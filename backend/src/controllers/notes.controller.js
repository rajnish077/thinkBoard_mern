import Note from "../models/notes.model.js";

export const getAllNotes = async (_, res) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 }); // Newest First, -1 will sort in desc. order (Newest First)
    res.status(200).json({ notes });
  } catch (error) {
    console.error("Error In getting the all Notes..", error);
    res.status(500).json({ message: "Internal server Error...", error });
  }
};

export const getNoteById = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) {
      return res.status(404).json({
        message: "Note NOT Found!",
      });
    }
    res.status(200).json({ message: "Note Find By Id", note });
  } catch (error) {
    console.error("Error getting the Notes..", error);
    res.status(500).json({ message: "Internal server Error...", error });
  }
};

export const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;
    const note = new Note({
      title,
      content,
    });
    const savedNote = await note.save();
    res.status(201).json(
      // message: "Hurray!! Note created successfully!",
      savedNote
    );
  } catch (error) {
    console.error("Error In creating a Notes..", error);
    res.status(500).json({ message: "Internal server Error...", error });
  }
};

export const updateNote = async (req, res) => {
  try {
    const { title, content } = req.body;
    const updatedNote = await Note.findByIdAndUpdate(
      req.params.id,
      {
        title,
        content,
      },
      { new: true }
    );
    if (!updatedNote) {
      return res.status(404).json({
        message: "Note Not Found",
      });
    }
    res.status(200).json({
      message: "Note Updated Successfully",
      updatedNote,
    });
  } catch (error) {
    console.error("Error In Updating a Note..", error);
    res.status(500).json({ message: "Internal server Error...", error });
  }
};

export const deleteNote = async (req, res) => {
  try {
    const deletedNote = await Note.findByIdAndDelete(req.params.id);
    if (!deletedNote) {
      return res.status(404).json({
        message: "Note Not Found",
      });
    }
    res.status(200).json({
      message: "Note Deleted Successfully",
      deletedNote,
    });
  } catch (error) {
    console.error("Error In Updating a Note..", error);
    res.status(500).json({ message: "Internal server Error...", error });
  }
};
