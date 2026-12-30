export function readyForReview(task) {
  return task.status === 'Finished' && Boolean(task.proposal_id) && task.checks_passed === true && task.decision === 'pending';
}
