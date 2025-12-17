const express = require('express');
const router = express.Router();
const Project = require('../models/Project');

// LIST
router.get('/', async (req, res, next) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.render('projects/index', { title: 'Projects', projects });
  } catch (err) { next(err); }
});

// NEW FORM
router.get('/new', (req, res) => {
  res.render('projects/new', { title: 'New Project' });
});

// CREATE
router.post('/', async (req, res, next) => {
  try {
    // clanoviTima[] dolazi iz forme kao array
    const clanovi = Array.isArray(req.body.clanoviTima)
      ? req.body.clanoviTima.map(s => (s || '').trim()).filter(Boolean)
      : [];

    await Project.create({
      naziv: req.body.naziv,
      opis: req.body.opis,
      cijena: Number(req.body.cijena),
      obavljeniPoslovi: req.body.obavljeniPoslovi,
      datumPocetka: req.body.datumPocetka,
      datumZavrsetka: req.body.datumZavrsetka,
      clanoviTima: clanovi,
    });

    res.redirect('/projects');
  } catch (err) { next(err); }
});

// DETAILS
router.get('/:id', async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).send('Project not found');
    res.render('projects/show', { title: 'Project', project });
  } catch (err) { next(err); }
});

// EDIT FORM
router.get('/:id/edit', async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).send('Project not found');
    res.render('projects/edit', { title: 'Edit Project', project });
  } catch (err) { next(err); }
});

// UPDATE
router.post('/:id/update', async (req, res, next) => {
  try {
    const clanovi = Array.isArray(req.body.clanoviTima)
      ? req.body.clanoviTima.map(s => (s || '').trim()).filter(Boolean)
      : [];

    await Project.findByIdAndUpdate(req.params.id, {
      naziv: req.body.naziv,
      opis: req.body.opis,
      cijena: Number(req.body.cijena),
      obavljeniPoslovi: req.body.obavljeniPoslovi,
      datumPocetka: req.body.datumPocetka,
      datumZavrsetka: req.body.datumZavrsetka,
      clanoviTima: clanovi,
    });

    res.redirect(`/projects/${req.params.id}`);
  } catch (err) { next(err); }
});

// DELETE
router.post('/:id/delete', async (req, res, next) => {
  try {
    await Project.findByIdAndDelete(req.params.id);
    res.redirect('/projects');
  } catch (err) { next(err); }
});

module.exports = router;
