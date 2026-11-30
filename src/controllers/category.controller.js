import Category from "../models/Category.js"

export const create = async(req, res)=>{
    try{
const result = await Category.create(req.body)
        res.status(201).json({
            success:true,
            result
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({error:error.message})
    }
}
export const getAll = async(req, res)=>{
    try{
        const result = await Category.find()
        res.status(200).json({
            success:true,
            result
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({error:error.message})
    }
}
export const getOne = async(req, res)=>{
    try{
        const {id} = req.params
        const result = await Category.findById(id)
        res.status(200).json({
            success:true,
            result
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({error:error.message})
    }
}
export const Update = async(req, res)=>{
    try{
        const {id} = req.params
        const result = await Category.findByIdAndUpdate(id,req.body,{new:true})
        res.status(200).json({
            success:true,
            result
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({error:error.message})
    }
}
export const remove = async(req, res)=>{
    try{
        const {id} = req.params
        await Category.findByIdandDelete(id)
        res.status(200).json({
            success:true,
            message:"Delete Sucessfully!"
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({error:error.message})
    }
}