import {
  EndpointAuthType,
  EndpointRequestType,
  EndpointHandler,
  reportError,
  sequelize
} from 'node-server-engine';
import { Response } from 'express';
import { Temple } from 'db';
import { nanoid } from 'nanoid';

// POST /temples - Create temple
export const createTempleHandler: EndpointHandler<EndpointAuthType.NONE> = async (
  req: EndpointRequestType[EndpointAuthType.NONE],
  res: Response
) => {
  const { name, address, city, state, country, logo } = req.body;

  const transaction = await sequelize.transaction();

  try {
    // 1. Create the Temple
    const temple_code = `tem-${nanoid(4).toUpperCase()}`; // Generate a unique code like tem-X798
    const temple = await Temple.create({
      name, 
      code: temple_code, 
      address, city, state, country, logo,
      status: 'active',
      created_by: null
    }, { transaction });

    await transaction.commit();

    res.status(201).json({
      message: 'Temple created successfully',
      temple
    });
  } catch (error) {
    if (transaction) await transaction.rollback();
    reportError(error);
    res.status(500).json({ message: 'Error creating temple', error: (error as Error).message });
  }
};

// GET /temples - Get all temples
export const getAllTemplesHandler: EndpointHandler<EndpointAuthType.NONE> = async (
  _req: EndpointRequestType[EndpointAuthType.NONE],
  res: Response
) => {
  try {
    const temples = await Temple.findAll();
    res.status(200).json({ temples });
  } catch (error) {
    reportError(error);
    res.status(500).json({ message: 'Error fetching temples', error });
  }
};

// GET /temples/:temple_id - Get temple by ID
export const getTempleByIdHandler: EndpointHandler<EndpointAuthType.NONE> = async (
  req: EndpointRequestType[EndpointAuthType.NONE],
  res: Response
) => {
  const { temple_id } = req.params;
  try {
    const temple = await Temple.findByPk(temple_id);
    if (!temple) {
      res.status(404).json({ message: 'Temple not found' });
      return;
    }
    res.status(200).json({ temple });
  } catch (error) {
    reportError(error);
    res.status(500).json({ message: 'Error fetching temple', error });
  }
};

// PUT /temples/:temple_id - Update temple
export const updateTempleHandler: EndpointHandler<EndpointAuthType.NONE> = async (
  req: EndpointRequestType[EndpointAuthType.NONE],
  res: Response
) => {
  const { temple_id } = req.params;
  const updates = req.body;
  try {
    const temple = await Temple.findByPk(temple_id);
    if (!temple) {
      res.status(404).json({ message: 'Temple not found' });
      return;
    }
    await temple.update(updates);

    res.status(200).json({ message: 'Temple updated', temple });
  } catch (error) {
    reportError(error);
    res.status(500).json({ message: 'Error updating temple', error });
  }
};

// PATCH /temples/:temple_id/status - Update temple status
export const updateTempleStatusHandler: EndpointHandler<EndpointAuthType.NONE> = async (
  req: EndpointRequestType[EndpointAuthType.NONE],
  res: Response
) => {
  const { temple_id } = req.params;
  const { status } = req.body;
  try {
    const temple = await Temple.findByPk(temple_id);
    if (!temple) {
      res.status(404).json({ message: 'Temple not found' });
      return;
    }
    temple.status = status;
    await temple.save();
    res.status(200).json({ message: 'Temple status updated', temple });
  } catch (error) {
    reportError(error);
    res.status(500).json({ message: 'Error updating temple status', error });
  }
};

// DELETE /temples/:temple_id - Delete temple
export const deleteTempleHandler: EndpointHandler<EndpointAuthType.NONE> = async (
  req: EndpointRequestType[EndpointAuthType.NONE],
  res: Response
) => {
  const { temple_id } = req.params;
  try {
    const temple = await Temple.findByPk(temple_id);
    if (!temple) {
      res.status(404).json({ message: 'Temple not found' });
      return;
    }
    await temple.destroy();
    res.status(200).json({ message: 'Temple deleted successfully' });
  } catch (error) {
    reportError(error);
    res.status(500).json({ message: 'Error deleting temple', error });
  }
};
