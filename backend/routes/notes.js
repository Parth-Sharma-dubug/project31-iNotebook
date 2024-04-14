const express = require("express");
const router = express.Router();
var fetchuser = require("../middleware/fetchuser");
const { body, validationResult } = require("express-validator");
var Notes = require("../modles/Notes");

//ROUTE 1
//Get all the notes using : GET "/api/auth/fetchallnotes" ,login required
router.get("/fetchallnotes", fetchuser, async (req, res) => {
  try {
    const notes = await Notes.find({ user: req.user.id });
    res.json(notes);
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Internal server error");
  }
});

//ROUTE 2
//add new notes using : GET "/api/auth/addnote" ,login required
router.get(
  "/addnote",
  fetchuser,
  [
    body("title", "Enter a valid title").isLength({ min: 3 }),
    body("description", "description must be of minimum 5 characters").isLength(
      { min: 5 }
    ),
  ],
  async (req, res) => {
    try {
      const { title, description, tag } = req.body;
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }
      const note = new Notes({
        title,
        description,
        tag,
        user: req.user.id,
      });
      const saveNote = await note.save();
      res.json(saveNote);
    } catch (error) {
      console.error(error.message);
      res.status(500).send("Internal server error");
    }
  }
);

//ROUTE 3
//Update an existing Note using : PUT "/api/auth/updatenote" ,login required
router.put("/updatenote/:id", fetchuser, async (req, res) => {
  try {
    const { title, description, tag } = req.body;
    const newNote = {};
    if (title) {
      newNote.title = title;
    }
    if (description) {
      newNote.description = description;
    }
    if (tag) {
      newNote.tag = tag;
    }

    const notes = Notes.findById(req.params.id);
    if (!notes) {
      res.statu(404).send("Not Found");
    }
    if (notes.user.toString() !== req.user.id) {
      return req.status(401).send("Not Allowed");
    }
    notes = await Notes.findByIdAndUpdate(
      req.params.id,
      { $set: newNote },
      { new: true }
    );
    res.json({ notes });
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Internal server error");
  }
});

//ROUTE 4
//Delete an existing Note using : DELETE "/api/auth/deletenote" ,login required
router.delete("/deletenote/:id", fetchuser, async (req, res) => {
  try {
    const notes = Notes.findById(req.params.id);
    if (!notes) {
      res.statu(404).send("Not Found");
    }

    if (notes.user.toString() !== req.user.id) {
      return req.status(401).send("Not Allowed");
    }
    notes = await Notes.findByIdAndDelete(req.params.id);
    res.json({ success: "note has been deleted" });
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Internal server error");
  }
});

module.exports = router;
