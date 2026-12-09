const asyncHandler = (requestHandler)=>{  // request handeler is anothe func we're using again function in side a fnc
    (req,res,next)=>{
        Promise.resolve(requestHandler(req,res,next)).catch((err)=>next(err)) // after resolve the .catch is behaving the reject 
    }

} 


export {asyncHandler}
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