const asyncHandler = (requestHandler) => {
  // asyc handler is a higher order functio and accpect a fucntion and return and  will act as an wrapper so we don't have to write promises again and again
  return (req, res, next) => {
    Promise.resolve(requestHandler(req, res, next)).catch((err) => next(err)); // after resolve the .catch is behaving the reject
    // request handeler is anothe func we're using again function in side a fnc
  };
};

export { asyncHandler };
// it's an higher order function: the functions which treat themselfs as an function ass weel as kinda variable
// const asyncHandler=(fn)=>()=>{}

// const asyncHandler  = ()=>{}
// const asyncHandler = (func)=>()=>{}
// const asyncHandler = (func)=> async()=>{}

//  const asyncHandler = (fn)=> async(req, res,next) =>{    // also 4th one is error
//  try{
// await fn(req, res, next)
//  }catch(error) {
//     res.status(error.code||500).json({
//         success:false,
//         message:error.message
//     })
//  }
// }
