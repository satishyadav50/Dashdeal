const Maincategory = require("../models/maincategory.model")
const fs = require("fs")
async function createRecord(req, res) {

    try {
        const data = new Maincategory(req.body)
        if (req.file)

            data.pic = req.file.path
        await data.save()
        res.send({
            result: "Done",
            data: data
        })
    } catch (error) {
        if (req.file) {

            try {
                if (req.file)
                    fs.unlinkSync(req.file.path)

            } catch (error) {

            }

            errorMessage = error.keyValue
                ? Object.fromEntries(Object.keys(error.keyValue).map(key =>
                    [key, `Maincategory with This Name is Already Exist`]
                ))
                : Object.fromEntries(Object.keys(error.errors).map(key =>
                    [key, error.errors[key].message]))

            res.status(Object.values(errorMessage).length !== 0 ? 400 : 500).send({
                result: "Fail",
                reason: Object.values(errorMessage).length !== 0
                    ? errorMessage
                    : "Internal Server error"
            })
        }
    }

}

async function getRecord(req, res) {
    try {
        let data = await Maincategory.find().sort({ _id: -1 })
        res.send({
            result: "Done",
            data: data,
            count: data.length

        })
    } catch (error) {
        res.status(500).send({
            result: "fail",
            reason: "Internal server error"
        })
    }

}


async function getSingleRecord(req, res) {
    try {
        let data = await Maincategory.findOne({ _id: req.params._id })
        if (data) {
            res.send({
                result: "done",
                data: data
            })
        }
        else {
            res.status(404).send({
                result: "Fail",
                reason: "No Such Record Exist"
            })
        }
    } catch (error) {

    }


}

async function updateRecord(req, res) {
    try {
        let data = await Maincategory.findOne({ _id: req.params._id })
        if (data) {
            data.name = req.body.name ?? data.name
            data.status = req.body.status ?? data.status
            if (await data.save() && req.file) {
                try {
                    fs.unlinkSync(data.pic)
                }
                catch (error) { }
                data.pic = req.file.path
                await data.save()

            }
            res.send({
                result: "done",
                data: data
            })
        }
        else {
            res.status(404).send({
                result: "Fail",
                reason: "No such Record Exist"
            })
        }
    }
    catch (error) {
        if (req.file) {
            try {
                fs.unlinkSync(data.pic)
            } catch (error) {

            }
        }
        let errorMessage = error.keyValue
            ? Object.fromEntries(Object.keys(error.keyValue).map(key =>
                [key, `Maincategory with This Name is Already Exist`]
            ))
            : Object.fromEntries(Object.keys(error.errors).map(key =>
                [key, error.errors[key].message]))

        res.status(Object.values(errorMessage).length !== 0 ? 400 : 500).send({
            result: "Fail",
            reason: Object.values(errorMessage).length !== 0
                ? errorMessage
                : "Internal Server error"
        })
    }




    res.status(500).send({
        result: "Fail",
        reason: "Interval Server error"
    })
}

async function deleteRecord(req, res) {
    try {
        let data = await Maincategory.findOne({ _id: req.params._id })
        if (data) {
             await data.deleteOne()

            try {
                fs.unlinkSync(data.pic)
            } catch (error) {
            }
            res.send({
                result: "Done"

            })
        }

    } catch (error) {

    }

}

module.exports = {
    createRecord,
    getRecord,
    getSingleRecord,
    updateRecord,
    deleteRecord
}