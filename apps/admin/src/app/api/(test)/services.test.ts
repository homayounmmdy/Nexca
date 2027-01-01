import { describe, it, expect, vi, beforeEach, type Mock } from 'vitest';
import { GET, POST } from '@/app/api/services/route';
import RequestHandler from '@/util/handler/RequestHandler';
import ServicesCash from '@/cash/ServicesCash';
import { ServiceModel } from '@/models';

vi.mock('@/util/handler/RequestHandler');
vi.mock('@/models', () => ({
   ServiceModel: {},
}));
vi.mock('@/cash/ServicesCash', () => ({
   default: [],
}));

describe('Services Route', () => {
   let mockGetAll: Mock;
   let mockPost: Mock;

   beforeEach(() => {
      vi.clearAllMocks();

      mockGetAll = vi.fn();
      mockPost = vi.fn();

      vi.mocked(RequestHandler).mockImplementation(function () {
         return {
            GetAll: mockGetAll,
            Post: mockPost,
         } as never;
      });
   });

   it('should call RequestHandler.GetAll', async () => {
      const mockResponse = { success: true };
      mockGetAll.mockResolvedValue(mockResponse);

      const res = await GET();

      expect(RequestHandler).toHaveBeenCalledWith(ServiceModel, ServicesCash);
      expect(mockGetAll).toHaveBeenCalled();
      expect(res).toBe(mockResponse);
   });

   it('should throw if GetAll fails', async () => {
      mockGetAll.mockRejectedValue(new Error('DB failed'));

      await expect(GET()).rejects.toThrow('DB failed');
   });

   it('should call RequestHandler.Post with request', async () => {
      const req = new Request('http://localhost/api/services', {
         method: 'POST',
         body: JSON.stringify({ formData: { title: 'Web Development' } }),
      });

      const mockResponse = { created: true };
      mockPost.mockResolvedValue(mockResponse);

      const res = await POST(req);

      expect(RequestHandler).toHaveBeenCalledWith(ServiceModel, ServicesCash);
      expect(mockPost).toHaveBeenCalledWith(
         req,
         'Service Created successfully'
      );
      expect(res).toBe(mockResponse);
   });

   it('should throw if Post fails', async () => {
      const req = new Request('http://localhost', { method: 'POST' });

      mockPost.mockRejectedValue(new Error('Create failed'));

      await expect(POST(req)).rejects.toThrow('Create failed');
   });

   it('should handle invalid request body', async () => {
      const req = new Request('http://localhost', {
         method: 'POST',
         body: 'invalid-json',
      });

      mockPost.mockRejectedValue(new Error('Invalid JSON'));

      await expect(POST(req)).rejects.toThrow();
   });
});
