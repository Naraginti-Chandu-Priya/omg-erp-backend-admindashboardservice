import { Schema } from 'express-validator';

export const createTempleValidator: Schema = {
  name: {
    in: 'body',
    exists: { errorMessage: 'Name is required' },
    isString: true
  }
};

export const updateTempleValidator: Schema = {
  name: {
    in: 'body',
    optional: true,
    isString: true
  }
};

export const updateTempleStatusValidator: Schema = {
  status: {
    in: 'body',
    exists: { errorMessage: 'Status is required' },
    isIn: {
      options: [['active', 'inactive']],
      errorMessage: 'Status must be active or inactive'
    }
  }
};
