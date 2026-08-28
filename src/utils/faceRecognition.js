import * as faceapi from 'face-api.js';

const MODEL_URL = '/models';

// Multi-extension fallback fetcher for reference photos
async function fetchReferenceImage(basePathWithoutExt) {
  const extensions = ['.jpg', '.jpeg', '.png', '.webp', '.JPG', '.PNG', '.JPEG'];
  for (const ext of extensions) {
    const fullPath = `${basePathWithoutExt}${ext}`;
    try {
      const img = await faceapi.fetchImage(fullPath);
      if (img) return img;
    } catch {
      // try next extension
    }
  }
  return null;
}

let modelsLoaded = false;

// Load models once
export async function loadModels() {
  if (modelsLoaded) return;
  try {
    await Promise.all([
      faceapi.nets.ssdMobilenetv1.loadFromUri(MODEL_URL),
      faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
      faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL),
    ]);
    modelsLoaded = true;
  } catch (error) {
    console.warn('Face API models failed to load from /models.', error);
    throw new Error('Face-api models missing in public/models/. Please place ssd_mobilenetv1, face_landmark_68, and face_recognition models in public/models/');
  }
}

// Get descriptor from an image base path (supports .jpg, .png, .jpeg, .webp)
async function getDescriptorForPerson(basePathWithoutExt) {
  try {
    const img = await fetchReferenceImage(basePathWithoutExt);
    if (!img) return null;
    const detection = await faceapi
      .detectSingleFace(img)
      .withFaceLandmarks()
      .withFaceDescriptor();
    return detection ? detection.descriptor : null;
  } catch (err) {
    console.warn(`Could not process reference photo for ${basePathWithoutExt}`, err);
    return null;
  }
}

// Main recognition function
export async function recognizeFaces(uploadedImageElement) {
  await loadModels();

  // Load reference descriptors with automatic file extension matching
  const brotherDesc = await getDescriptorForPerson('/assets/photos/brother');
  const sister1Desc = await getDescriptorForPerson('/assets/photos/sister1');
  const sister2Desc = await getDescriptorForPerson('/assets/photos/sister2');
  const sister3Desc = await getDescriptorForPerson('/assets/photos/sister3');

  // Build label descriptors
  const labeledDescriptors = [
    new faceapi.LabeledFaceDescriptors('brother', [brotherDesc]),
    new faceapi.LabeledFaceDescriptors('sister1', [sister1Desc]),
    new faceapi.LabeledFaceDescriptors('sister2', [sister2Desc]),
    new faceapi.LabeledFaceDescriptors('sister3', [sister3Desc]),
  ].filter((ld) => ld.descriptors[0] !== null);

  if (labeledDescriptors.length === 0) {
    throw new Error('No reference photos processed. Please add brother.jpg, sister1.jpg, sister2.jpg, sister3.jpg to public/assets/photos/');
  }

  const matcher = new faceapi.FaceMatcher(labeledDescriptors, 0.55); // matching threshold

  // Detect all faces in uploaded image
  const detections = await faceapi
    .detectAllFaces(uploadedImageElement)
    .withFaceLandmarks()
    .withFaceDescriptors();

  if (!detections || detections.length === 0) {
    return { brotherFound: false, sisterFound: null };
  }

  let brotherFound = false;
  let sisterFound = null;

  for (const detection of detections) {
    const match = matcher.findBestMatch(detection.descriptor);
    if (match.label === 'brother') brotherFound = true;
    if (['sister1', 'sister2', 'sister3'].includes(match.label)) {
      sisterFound = match.label; // 'sister1', 'sister2', or 'sister3'
    }
  }

  return { brotherFound, sisterFound };
}
