// types.js

/**
 * @typedef {'customer' | 'feriwala' | 'kabadiwala' | 'godam'} UserRole
 */

/**
 * @typedef {Object} User
 * @property {string} id
 * @property {string} name
 * @property {string} email
 * @property {string} phone
 * @property {UserRole} role
 * @property {string} [profileImage]
 */

/**
 * @typedef {Object} ScrapType
 * @property {string} id
 * @property {string} name
 * @property {string} icon
 * @property {number} pricePerKg
 */

/**
 * @typedef {Object} PickupRequest
 * @property {string} id
 * @property {string} customerId
 * @property {string} customerName
 * @property {string} customerPhone
 * @property {string} customerAddress
 * @property {string} scrapType
 * @property {number} quantity
 * @property {number} totalPrice
 * @property {'pending' | 'accepted' | 'picked_up' | 'delivered' | 'completed'} status
 * @property {string} [feriwaladId]
 * @property {string} [feriwaladName]
 * @property {Date} createdAt
 * @property {Date} updatedAt
 */

/**
 * @typedef {Object} Transaction
 * @property {string} id
 * @property {string} pickupId
 * @property {number} amount
 * @property {number} commission
 * @property {'pending' | 'completed'} status
 * @property {Date} createdAt
 */

/**
 * @typedef {Object} NavigationState
 * @property {UserRole | null} currentRole
 * @property {string} currentScreen
 * @property {string | null} previousScreen
 */
