import { Request, Response } from "express";
import { fetchAllPodsService, fetchMyPods, fetchPublicPods, fetchPrivatePods } from "../../services/pods/fetchPods.service.js";
import { fetchPodById } from "../../services/pods/fetchPodById.service.js";
import { success } from "zod";

// get all pods (public pods + private pods where user is a member)
export const getPodsData = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.sub

    const pods = await fetchAllPodsService(userId)

    res.status(200).json({
      success: true,
      count: pods.length,
      pods,
    })
  } catch (error) {
    console.error("getPodsData error:", error)
    res.status(500).json({
      success: false,
      message: "Error fetching pods data",
    })
  }
}

// get all public pods 
export const getPublicPods = async (req: Request, res: Response) => {
  try {
    const pods = await fetchPublicPods()

    res.status(200).json({
      success: true,
      count: pods.length,
      pods,
    })
  } catch (error) {
    console.error("getPublicPods error:", error)
    res.status(500).json({
      success: false,
      message: "Error fetching public pods",
    })
  }
}

// get all private pods
export const getPrivatePods = async (req: Request, res: Response) => {
  try {
    const pods = await fetchPrivatePods()

    res.status(200).json({
      success: true,
      count: pods.length,
      pods,
    })
  } catch (error) {
    console.error("getPrivatePods error:", error)
    res.status(500).json({
      success: false,
      message: "Error fetching private pods",
    })
  }
}

// get pods for the authenticated user
export const getMyPods = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.sub

    const pods = await fetchMyPods(userId!)

    res.status(200).json({
      success: true,
      count: pods.length,
      pods,
    })
  } catch (error) {
    console.error("getMyPods error:", error)
    res.status(500).json({
      success: false,
      message: "Error fetching user's pods",
    })
  }
}

// get a particular podinfo by podId
export const getPodById = async (req: Request, res: Response) => {
  try {
    const podId = Array.isArray(req.params.podId) ? req.params.podId[0] : req.params.podId;
    const pod = await fetchPodById(podId);

    if (!pod) {
      return res.status(404).json({
        success: false,
        message: "Pod not found",
      });
    }
    res.status(200).json({
      success: true,
      pod,
    });
  } catch (error) {
    console.error("getPodById error:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching pod data",
    });
  }
};