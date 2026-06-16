import { describe, it, expect, vi, beforeEach } from 'vitest';
import { authenticate } from '../../middlewares/auth.middleware.js';
import * as jwtUtils from '../../utils/jwt.js';

describe('authenticate middleware', () => {

  let req, res, next;

  beforeEach(() => {
    req = { headers: {} };
    res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn()
    };
    next = vi.fn();
  });

  it('should return 401 if Authorization header is missing', () => {
    authenticate(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({ message: 'Unauthorized' });
    expect(next).not.toHaveBeenCalled();
  });

  it('should return 401 if Authorization header does not start with Bearer', () => {
    req.headers.authorization = 'Basic sometoken';

    authenticate(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(next).not.toHaveBeenCalled();
  });

  it('should return 403 if the token is invalid', () => {
    req.headers.authorization = 'Bearer bad.token.here';

    authenticate(req, res, next);

    expect(res.status).toHaveBeenCalledWith(403);
    expect(res.json).toHaveBeenCalledWith({ message: 'Invalid token' });
    expect(next).not.toHaveBeenCalled();
  });

  it('should call next() and attach the payload to req.user with a valid token', () => {
    const payload = { id: 'abc123', email: 'user@test.com' };
    vi.spyOn(jwtUtils, 'verifyAccessToken').mockReturnValue(payload);

    req.headers.authorization = 'Bearer validtoken';

    authenticate(req, res, next);

    expect(next).toHaveBeenCalled();
    expect(req.user).toEqual(payload);
    expect(res.status).not.toHaveBeenCalled();
  });

});
