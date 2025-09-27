const productModel =require('../Models/productModel')

//Get Products API --http://localhost:3000/api/v1/products

exports.getProducts=async (req,res,next)=>{

    const products=await productModel.find({})
    res.json({
        success:true,
        products
    })
}


//Get Single Product API --http://localhost:3000/api/v1/product/68d74dc91eafa55f5a6ad809

exports.getSingleProduct=async(req,res,next)=>{
    try{
            const product = await productModel.findById(req.params.id)

            res.json({
                success:true,
                product
            })
    }
    catch(error)
    {

         res.status(404).json({
                success:false,
                message:'Unable to get product details with that ID'
            })

    }

}

