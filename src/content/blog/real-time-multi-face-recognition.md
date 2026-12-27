---
title: "Designing a real-time multi-face recognition system with FaceNet and MTCNN"
description: "How I built an attendance system that recognises several faces in one frame, using MTCNN to find faces and FaceNet embeddings to match them."
date: 2026-01-15
updated: 2026-12-27
tags: [Computer vision, PyTorch, FaceNet]
project: multi-face-recognition-attendance
lab: threshold
---

Real-time face recognition is a challenging computer vision problem that requires accuracy, speed, and robustness under real-world conditions. In this article, I’ll walk through how I designed a **multi-face recognition system** using **MTCNN for face detection** and **FaceNet for deep metric learning-based recognition**.

This project focuses on handling multiple faces per frame, pose variations, threshold tuning, and real-time GPU-accelerated inference.

## Problem Statement

Traditional face recognition systems often fail when:
- Multiple faces appear in a single frame  
- Faces vary in pose, lighting, or scale  
- Real-time performance is required  

The goal was to build a system that can **detect, encode, and recognize multiple faces simultaneously** without falling behind the camera.

## System Architecture Overview

The system is divided into five major stages:

1. Face Detection  
2. Face Alignment & Preprocessing  
3. Embedding Generation  
4. Similarity Matching  
5. Real-Time Inference Pipeline  

Each stage is optimized independently to ensure scalability and performance.

## Face Detection with MTCNN

For face detection, I used **MTCNN (Multi-task Cascaded Convolutional Networks)** due to its ability to:
- Detect faces at different scales  
- Extract facial landmarks  
- Perform well under varied lighting  

### Implementing Face Detection

```python
from facenet_pytorch import MTCNN
import cv2

# Initialize MTCNN
mtcnn = MTCNN(keep_all=True, device='cuda')

# Detect faces in a frame
boxes, _ = mtcnn.detect(frame)

# Draw bounding boxes
for box in boxes:
    cv2.rectangle(frame, (box[0], box[1]), (box[2], box[3]), (0, 255, 0), 2)
```

MTCNN outputs bounding boxes and landmarks, which are later used for alignment and cropping before recognition.

## Embedding Generation Using FaceNet

Once faces are detected, each face is passed through **FaceNet (InceptionResNetV1)** to generate a **512-dimensional embedding**.

```python
from facenet_pytorch import InceptionResnetV1

# Load pretrained FaceNet model
resnet = InceptionResnetV1(pretrained='vggface2').eval().to('cuda')

# Generate embedding for a cropped face
embedding = resnet(face_tensor.unsqueeze(0))
```

Key ideas behind FaceNet:
- Converts faces into numerical vectors  
- Uses **metric learning** instead of classification  
- Ensures embeddings of the same identity are closer in vector space  

This makes the system scalable to new identities without retraining the model.

## Metric Learning & Similarity Matching

Instead of softmax classification, the system uses **Cosine Similarity** to match embeddings against the database.

```python
import torch.nn.functional as F

# Calculate similarity
similarity = F.cosine_similarity(embedding_1, embedding_2)

# Match if similarity exceeds threshold
if similarity > 0.75:
    return "Match Found"
else:
    return "Unknown Identity"
```

I conducted threshold tuning experiments to balance:
- False Positives  
- False Negatives  

The right value depends on your camera, your light and how costly each mistake is. For attendance, a missed match is a small annoyance, but a wrong match marks the wrong person present, so I set the limit on the strict side.

## Multi-Pose Enrollment Strategy

To improve robustness, I implemented a **multi-pose enrollment pipeline**, where multiple face samples per identity are stored:
- Frontal  
- Slight left/right rotations  
- Different expressions  

This helped the system cope with turned heads and changing light.

## Real-Time Inference Pipeline

The final system supports:
- Multiple faces per frame  
- Live webcam or video input  
- GPU acceleration when one is available  

Optimizations included:
- Batch processing of detected faces  
- Efficient memory management  
- Asynchronous frame handling  

## Challenges Faced

Some key challenges during development:
- Balancing accuracy vs speed  
- Threshold tuning across different lighting conditions  
- Handling false detections in crowded scenes  

Each issue required iterative testing and real-world validation.

## Results & Performance

- Multi-face recognition in real time  
- Steady on live video with a GPU  
- Scalable to new identities  

The system performed reliably across varied environments and camera conditions.

## Key Learnings

This project strengthened my understanding of:
- Deep metric learning  
- Real-time computer vision pipelines  
- System-level optimization  
- Practical ML deployment challenges  

It reinforced the importance of combining **theory with engineering trade-offs**.

## Conclusion

Designing a real-time multi-face recognition system requires more than just a good model—it demands careful pipeline design, threshold tuning, and performance optimization. By combining **MTCNN and FaceNet**, I built a working system. An early version of it won third prize at the District Science Fair 2025 in Purnea.

## What’s Next?

Future improvements could include:
- Face tracking to reduce redundant detection  
- Database indexing for faster matching  
- Edge-device deployment  

You can read the code in the [Multi-Face-Recognition-System repository](https://github.com/IdealAnkit/Multi-Face-Recognition-System).
