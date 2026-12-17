const Gallery = require('../models/Gallery.Model');


exports.createGallery = async (req, res) => {
    try {
        const { title, imageUrl, date} = req.body;
        if (!title || !imageUrl  || !date ) {
            return res.status(400).json({ status: "N", error: "All fields are required" });
        }

        const newGallery = new Gallery({ title, imageUrl, date });
        await newGallery.save();
        res.status(201)
            .json({ status: "Y", message: "Gallery created successfully" });
    }
    catch (error) {
        console.log(error)
        return res
            .status(500)
            .json({ status: "N", error: `Internal Server Error: ${error}` });
    }
};
exports.getGallery = async (req, res) => {
    try {
        const gallerys = await Gallery.find();
        if (!gallerys || gallerys.length === 0) {
            return res.status(400).json({ status: "N", message: "No data found" });
        }
        return res.status(201)
            .json({ status: "Y", message: "success", data: gallerys });
    }
    catch (error) {
        console.log(error)
        return res
            .status(500)
            .json({ status: "N", error: `Internal Server Error: ${error}` });
    }
};

exports.deleteGallery = async (req, res) => {
    let id = req.params.id;
    try {
        const gallery = await Gallery.findByIdAndDelete(id);
        if (!gallery) {
            return res.status(400).json({ status: "Y", message: 'No gallery found' })
        }

        return res.status(201)
            .json({ status: "Y", message: "gallery deleted succesfully " });
    }
    catch (error) {
        console.log(error)
        return res
            .status(500)
            .json({ status: "N", error: `Internal Server Error: ${error}` });
    }
};
exports.updateGallery = async (req, res) => {
    let id = req.params.id;
    try {
        const { title, imageUrl, date } = req.body;
        if (!title || !imageUrl  || !date) {
            return res.status(400).json({ status: "N", error: "All fields are required" });
        }
        const gallery = await Gallery.findById(id);
        if (!gallery) {
            return res.status(400).json({ status: "Y", message: 'no gallery found' })
        }
        const updatedGallery = await Gallery.findByIdAndUpdate(id,
            {
                title, imageUrl, date
            });
       if(updatedGallery){
         return res.status(201)
            .json({ status: "Y", message: "gallery updated succesfully " });
       }
    }
    catch (error) {
        console.log(error)
        return res
            .status(500)
            .json({ status: "N", error: `Internal Server Error: ${error}` });
    }

};