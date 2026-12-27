---
title: "Metric learning explained: how face recognition models actually work"
description: "Face recognition does not predict a name. It measures distance. A plain explanation of embeddings, triplet loss and match thresholds, with a demo to try."
date: 2025-12-22
updated: 2026-12-27
tags: [Machine learning, FaceNet, Explainer]
project: multi-face-recognition-attendance
lab: threshold
---

Face recognition systems today don’t work like traditional classifiers. Instead of predicting a name directly, modern systems rely on **metric learning**, a powerful approach that learns how to measure similarity between faces.

In this article, I’ll explain **how metric learning works**, why it’s used in face recognition, and how models like **FaceNet** apply it in practice.

## Why Traditional Classification Falls Short

In a classification-based approach:
- Each person is treated as a fixed class  
- Adding a new identity requires retraining  
- Scalability becomes a major issue  

This is impractical for real-world systems where new faces are added frequently.

## What Is Metric Learning?

Metric learning trains a model to:
- Map inputs (faces) into a **numerical embedding space**
- Ensure **similar identities are close**
- Push **different identities far apart**

Instead of predicting labels, the model learns a **distance function**.

## Embeddings: The Core Idea

A face recognition model converts each detected face into a vector, typically:

```text
Face Image → Neural Network → 512-D Embedding
```

Faces of the same person produce embeddings that are close in vector space, while different people produce distant embeddings.

## How FaceNet Uses Metric Learning

FaceNet uses a deep CNN to generate embeddings and is trained using **Triplet Loss**, which enforces relative distances.

### Triplet Structure:
- **Anchor**: reference face  
- **Positive**: same identity  
- **Negative**: different identity  

The goal is:

```text
Distance(anchor, positive) < Distance(anchor, negative)
```

## Triplet Loss Explained

```python
loss = max(
  distance(anchor, positive) - distance(anchor, negative) + margin,
  0
)
```

This loss function:
- Pulls similar faces closer
- Pushes different faces apart
- Creates a well-separated embedding space

## Similarity Metrics in Inference

During inference, no training happens. Instead, embeddings are compared using similarity metrics such as:
- **Cosine Similarity**
- **Euclidean Distance**

```python
similarity = cosine_similarity(embedding1, embedding2)
```

If similarity exceeds a predefined threshold, the faces are considered a match.

## Threshold Tuning Matters

Choosing the right threshold is critical:
- **Low threshold** → False positives
- **High threshold** → False negatives

Threshold tuning is usually done using validation data to balance accuracy and reliability.

## Why Metric Learning Scales Better

Metric learning allows:
- Adding new identities **without retraining**
- Supporting **large-scale databases**
- Robust performance across **lighting and pose variations**

This makes it ideal for real-time face recognition systems.

## Real-World Applications

Metric learning is used in:
- Face recognition systems
- Person re-identification
- Image similarity search
- Recommendation systems

Its flexibility makes it widely applicable beyond faces.

## Key Takeaways

- Metric learning focuses on **distance**, not labels
- **Embeddings** represent identities numerically
- **Similarity metrics** drive recognition decisions
- **Scalability** is the biggest advantage

## Conclusion

Metric learning is the backbone of modern face recognition systems. By learning meaningful embeddings instead of fixed classes, models like FaceNet can recognise people they never saw in training.
