import { Endpoint, EndpointAuthType, EndpointMethod } from 'node-server-engine';
import {
  createTempleValidator,
  updateTempleValidator,
  updateTempleStatusValidator
} from './temples.validator';
import {
  createTempleHandler,
  getAllTemplesHandler,
  getTempleByIdHandler,
  updateTempleHandler,
  updateTempleStatusHandler,
  deleteTempleHandler
} from './temples.handler';

export const createTempleEndpoint = new Endpoint({
  path: '/temples',
  method: EndpointMethod.POST,
  handler: createTempleHandler,
  authType: EndpointAuthType.NONE,
  validator: createTempleValidator,
  middleware: []
});

export const getAllTemplesEndpoint = new Endpoint({
  path: '/temples',
  method: EndpointMethod.GET,
  handler: getAllTemplesHandler,
  authType: EndpointAuthType.NONE,
  validator: {},
  middleware: []
});

export const getTempleByIdEndpoint = new Endpoint({
  path: '/temples/:temple_id',
  method: EndpointMethod.GET,
  handler: getTempleByIdHandler,
  authType: EndpointAuthType.NONE,
  validator: {},
  middleware: []
});

export const updateTempleEndpoint = new Endpoint({
  path: '/temples/:temple_id',
  method: EndpointMethod.PUT,
  handler: updateTempleHandler,
  authType: EndpointAuthType.NONE,
  validator: updateTempleValidator,
  middleware: []
});

export const updateTempleStatusEndpoint = new Endpoint({
  path: '/temples/:temple_id/status',
  method: EndpointMethod.PATCH,
  handler: updateTempleStatusHandler,
  authType: EndpointAuthType.NONE,
  validator: updateTempleStatusValidator,
  middleware: []
});

export const deleteTempleEndpoint = new Endpoint({
  path: '/temples/:temple_id',
  method: EndpointMethod.DELETE,
  handler: deleteTempleHandler,
  authType: EndpointAuthType.NONE,
  validator: {},
  middleware: []
});
