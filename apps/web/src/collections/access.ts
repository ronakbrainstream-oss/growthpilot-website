import type { Access } from 'payload'

/** Signed-in editors see drafts; everyone else sees published documents only. */
export const publishedOrEditor: Access = ({ req }) =>
  req.user ? true : { _status: { equals: 'published' } }
export const editorOnly: Access = ({ req }) => Boolean(req.user)
