import { api, getProjects } from './_lib.js'

export default api(async (req, res) => {
  res.status(200).json({ projects: await getProjects() })
})
