app.put('/api/lessons/:id', (req, res) => {
  const { id } = req.params;
  const { name, project, chapter, address, date, time, tz, status } = req.body;

  const existing = db.prepare('SELECT * FROM lessons WHERE id = ?').get(id);
  if (!existing) {
    return res.status(404).json({ error: 'Lesson not found' });
  }

  db.prepare(`
    UPDATE lessons
    SET name = ?, project = ?, chapter = ?, address = ?, date = ?, time = ?, tz = ?, status = ?
    WHERE id = ?
  `).run(
    name ?? existing.name,
    project ?? existing.project,
    chapter ?? existing.chapter,
    address ?? existing.address,
    date ?? existing.date,
    time ?? existing.time,
    tz ?? existing.tz,
    status ?? existing.status,
    id
  );

  const updated = db.prepare('SELECT * FROM lessons WHERE id = ?').get(id);
  res.json(updated);
});

// Admin: Delete a lesson
app.delete('/api/lessons/:id', (req, res) => {
  const { id } = req.params;
  const info = db.prepare('DELETE FROM lessons WHERE id = ?').run(id);
  if (info.changes === 0) {
    return res.status(404).json({ error: 'Lesson not found' });
  }
  res.json({ success: true });
});

app.put('/api/chapters/:id', (req, res) => {
  const { id } = req.params;
  const { hours, goal } = req.body;

  const existing = db.prepare('SELECT * FROM chapters WHERE id = ?').get(id);
  if (!existing) {
    return res.status(404).json({ error: 'Chapter not found' });
  }

  db.prepare(`
    UPDATE chapters
    SET hours = ?, goal = ?
    WHERE id = ?
  `).run(
    hours !== undefined ? Number(hours) : existing.hours,
    goal !== undefined ? Number(goal) : existing.goal,
    id
  );

  const updated = db.prepare('SELECT * FROM chapters WHERE id = ?').get(id);
  res.json(updated);
});
