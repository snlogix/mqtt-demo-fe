export function formatStatus(status?: string) {
  switch (status) {
    case 'CREATED':
      return 'Finding a driver';
    case 'ASSIGNED':
      return 'Driver assigned';
    case 'PICKED':
      return 'On the way';
    case 'DELIVERED':
      return 'Delivered';
    default:
      return status || 'Processing';
  }
}
