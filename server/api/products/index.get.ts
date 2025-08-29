import { Product } from "~/server/models/product.model";
import mongoose from "mongoose";

export default defineEventHandler(async (event) => {
  let products;
  try {
    const query = getQuery(event)
    // console.log('asdfasdf ')
    let mongodb_query = {
      ...(query.isMine != false && { isMine: query.isMine } ),
      ...(query.title != '' && { title: query.title } ),
      ...(query.category != '' && { category: query.category }),
    }

    let sort_order =
    {
      ...(query.sort != '' && { price: Number(query.sort) }),
      // ...(query.sort != '' && { isMine: query.isMine })
    }

    await mongoose.connect("mongodb://localhost:27017/shop");

    products = await Product.find(mongodb_query).sort(sort_order);

  } catch (e) {
    console.error(e);
  }

  return products;
});



