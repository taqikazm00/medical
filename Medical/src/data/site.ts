// Business details used across the whole site. Change them here once.
// Anything left empty ('') simply doesn't appear on the site.
export const site = {
  name: 'Keystone Health Revenue',
  shortName: 'Keystone',
  email: 'info@keystonehealthrevenue.com',
  phone: '', // for example '(601) 555-0100'
  hours: '', // for example 'Monday to Friday, 8 am to 5 pm Central'
  address: '', // street address, shown above the state
  location: 'Mississippi, USA',
  social: {
    LinkedIn: '',
    Facebook: '',
    Instagram: '',
  },
  formEndpoint: (import.meta.env.VITE_FORM_ENDPOINT ?? '') as string,
}
