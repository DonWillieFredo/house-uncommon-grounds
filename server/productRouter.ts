import { publicProcedure, router } from './_core/trpc';
import * as db from './db';

export const productRouter = router({
  // Get all active products
  getAll: publicProcedure.query(async () => {
    return db.getAllProducts();
  }),
});
