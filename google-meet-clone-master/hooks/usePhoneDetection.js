import { useEffect, useRef, useState } from 'react';
import * as tf from '@tensorflow/tfjs';
import * as cocoSsd from '@tensorflow-models/coco-ssd';

const usePhoneDetection = (stream) => {
  const videoRef = useRef(null);
  const [model, setModel] = useState(null);
  const [isPhoneDetected, setIsPhoneDetected] = useState(false);

  useEffect(() => {
    const loadModel = async () => {
      try {
        const loadedModel = await cocoSsd.load();
        setModel(loadedModel);
        console.log("COCO-SSD model loaded");
      } catch (err) {
        console.error("Failed to load COCO-SSD model", err);
      }
    };
    loadModel();
  }, []);

  useEffect(() => {
    if (!stream || !model) return;

    const video = document.createElement('video');
    video.srcObject = stream;
    video.play();
    videoRef.current = video;

    const detectFrame = async () => {
      if (!videoRef.current || videoRef.current.readyState !== 4) {
        requestAnimationFrame(detectFrame);
        return;
      }

      try {
        const predictions = await model.detect(videoRef.current);
        const phone = predictions.find(p => p.class === 'cell phone');
        
        if (phone) {
          console.warn("Phone detected!", phone);
          setIsPhoneDetected(true);
          alert("Warning: Cell phone detected in camera feed!");
        } else {
          setIsPhoneDetected(false);
        }
      } catch (err) {
        console.error("Detection error:", err);
      }

      requestAnimationFrame(detectFrame);
    };

    detectFrame();

    return () => {
      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.srcObject = null;
      }
    };
  }, [stream, model]);

  return isPhoneDetected;
};

export default usePhoneDetection;
