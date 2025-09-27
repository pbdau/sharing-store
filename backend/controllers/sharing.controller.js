import Sharing from '../models/sharing.model.js';
import mongoose from 'mongoose';

export const getSharings = async (req, res) => {
  try {
    const sharings = await Sharing.find({});
    res.status(200).json({ success: true, data: sharings });
  } catch (error) {
    console.log('error in fetching sharings: ', error.message);
    res.status(500).json({ succes: false, message: 'Server Error' });
  }
};

export const getSharing = async (req, res) => {
  try {
    const sharing = await Sharing.findById(req.params.id);
    if (!sharing) {
      res.status(404).json({ succes: false, message: 'Sharing not found' });
    }
    res.status(200).json({ success: true, data: sharing });
  } catch (error) {
    console.log('error in fetching sharing: ', error.message);
    res.status(500).json({ succes: false, message: 'Server Error' });
  }
};

export const createSharing = async (req, res) => {
  const sharing = req.body; // user will send this data

  if (
    !sharing.name ||
    !sharing.sentence ||
    !sharing.sharingText ||
    !sharing.image
  ) {
    return res
      .status(400)
      .json({ succes: false, message: 'Please provide all fields' });
  }

  const newSharing = new Sharing(sharing);
  try {
    await newSharing.save();
    res.status(200).json({ succes: true, data: newSharing });
  } catch (error) {
    console.error('Error in Create product:', error.message);
    res.status(400).json({ success: false, message: 'Server Error' });
  }
};

export const updateSharing = async (req, res) => {
  const { id } = req.params;
  const sharing = req.body;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res
      .status(404)
      .json({ success: false, message: 'Invalide Sharing Id' });
  }

  try {
    const updateSharing = await Sharing.findByIdAndUpdate(id, sharing, {
      new: true,
    });
    res.status(200).json({ success: true, data: updateSharing });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

export const deleteSharing = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res
      .status(404)
      .json({ success: false, message: 'Invalide Sharing Id' });
  }

  try {
    await Sharing.findByIdAndDelete(id);
    res.status(200).json({ success: true, message: 'Sharing deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};
