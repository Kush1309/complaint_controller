let complaints = [];
let idCounter = 1;

// GET all complaints
export const getAllComplaints = (req, res) => {
  res.json(complaints);
};

// POST create new complaint
export const createComplaint = (req, res) => {
  const { title, description } = req.body;

  const newComplaint = {
    id: idCounter++,
    title,
    description,
    status: "open"
  };

  complaints.push(newComplaint);
  res.status(201).json(newComplaint);
};

// PUT resolve complaint
export const resolveComplaint = (req, res) => {
  const id = Number(req.params.id);
  const complaint = complaints.find(c => c.id === id);

  if (!complaint) {
    return res.status(404).json({ message: "Complaint not found" });
  }

  complaint.status = "resolved";
  res.json(complaint);
};

// DELETE complaint
export const deleteComplaint = (req, res) => {
  const id = Number(req.params.id);
  complaints = complaints.filter(c => c.id !== id);

  res.json({ message: "Complaint deleted" });
};
