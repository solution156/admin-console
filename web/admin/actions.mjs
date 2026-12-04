// Entitlement is granted by the server, never by UI state.
const projectID = /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/;
const code = /^[a-z][a-z0-9-]{0,62}@[1-9][0-9]{0,8}$/;
export async function enableRevision(request, project, revision) {
  if (!projectID.test(project) || !code.test(revision)) throw Error('Project hoặc revision không hợp lệ');
  return request(`/v1/projects/${project}/offerings/${revision}`, {method:'PUT'});
}
