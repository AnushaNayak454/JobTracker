const mongoose = require('mongoose');
const { Application, APPLICATION_STATUSES } = require('../models/Application');

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

/**
 * @desc    Get all job applications (with optional ?status= filter)
 * @route   GET /api/applications
 */
const getApplications = async (req, res, next) => {
  try {
    const { status } = req.query;
    const filter = { user: req.user._id };

    if (status && status !== 'All') {
      if (!APPLICATION_STATUSES.includes(status)) {
        return res.status(400).json({
          success: false,
          message: `Invalid status filter. Allowed values: ${APPLICATION_STATUSES.join(', ')}`,
        });
      }
      filter.status = status;
    }

    const applications = await Application.find(filter).sort({
      appliedDate: -1,
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: applications.length,
      data: applications,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get a single job application by ID
 * @route   GET /api/applications/:id
 */
const getApplicationById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid application ID',
      });
    }

    const application = await Application.findOne({ _id: id, user: req.user._id });

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found',
      });
    }

    res.status(200).json({
      success: true,
      data: application,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a new job application
 * @route   POST /api/applications
 */
const createApplication = async (req, res, next) => {
  try {
    const { companyName, jobRole, appliedDate, status, description } = req.body;

    if (!companyName || !String(companyName).trim()) {
      return res.status(400).json({
        success: false,
        message: 'Company name is required',
      });
    }

    if (!jobRole || !String(jobRole).trim()) {
      return res.status(400).json({
        success: false,
        message: 'Job role is required',
      });
    }

    if (!appliedDate || Number.isNaN(Date.parse(appliedDate))) {
      return res.status(400).json({
        success: false,
        message: 'A valid applied date is required',
      });
    }

    if (status && !APPLICATION_STATUSES.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Status must be one of: ${APPLICATION_STATUSES.join(', ')}`,
      });
    }

    const application = await Application.create({
      user: req.user._id,
      companyName: String(companyName).trim(),
      jobRole: String(jobRole).trim(),
      appliedDate: new Date(appliedDate),
      status: status || 'Applied',
      description: description ? String(description).trim() : '',
    });

    res.status(201).json({
      success: true,
      message: 'Job application added successfully',
      data: application,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update an existing job application
 * @route   PUT /api/applications/:id
 */
const updateApplication = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid application ID',
      });
    }

    const { companyName, jobRole, appliedDate, status, description } = req.body;
    const updates = {};

    if (companyName !== undefined) {
      if (!String(companyName).trim()) {
        return res.status(400).json({
          success: false,
          message: 'Company name cannot be empty',
        });
      }
      updates.companyName = String(companyName).trim();
    }

    if (jobRole !== undefined) {
      if (!String(jobRole).trim()) {
        return res.status(400).json({
          success: false,
          message: 'Job role cannot be empty',
        });
      }
      updates.jobRole = String(jobRole).trim();
    }

    if (appliedDate !== undefined) {
      if (!appliedDate || Number.isNaN(Date.parse(appliedDate))) {
        return res.status(400).json({
          success: false,
          message: 'A valid applied date is required',
        });
      }
      updates.appliedDate = new Date(appliedDate);
    }

    if (status !== undefined) {
      if (!APPLICATION_STATUSES.includes(status)) {
        return res.status(400).json({
          success: false,
          message: `Status must be one of: ${APPLICATION_STATUSES.join(', ')}`,
        });
      }
      updates.status = status;
    }

    if (description !== undefined) {
      updates.description = String(description).trim();
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No valid fields provided for update',
      });
    }

    const updatedApplication = await Application.findOneAndUpdate(
      { _id: id, user: req.user._id },
      updates,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedApplication) {
      return res.status(404).json({
        success: false,
        message: 'Application not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Job application updated successfully',
      data: updatedApplication,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a job application
 * @route   DELETE /api/applications/:id
 */
const deleteApplication = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid application ID',
      });
    }

    const deletedApplication = await Application.findOneAndDelete({
      _id: id,
      user: req.user._id,
    });

    if (!deletedApplication) {
      return res.status(404).json({
        success: false,
        message: 'Application not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Job application deleted successfully',
      data: deletedApplication,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getApplications,
  getApplicationById,
  createApplication,
  updateApplication,
  deleteApplication,
};
