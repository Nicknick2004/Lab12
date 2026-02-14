import Api from '@/services/Api'

export default {
  index () {
    return Api().get('coffees')
  },

  show (id) {
    return Api().get('coffee/' + id)
  },

  create (data) {
    return Api().post('coffee', data)
  },

  update (id, data) {
    return Api().put('coffee/' + id, data)
  },

  delete (id) {
    return Api().delete('coffee/' + id)
  }
}
