import request from '@/utils/request'

// 查询黑名单列表
export function listBlacklist(query) {
  return request({
    url: '/master/blacklist/list',
    method: 'get',
    params: query
  })
}

// 查询黑名单详细
export function getBlacklist(blacklistId) {
  return request({
    url: '/master/blacklist/' + blacklistId,
    method: 'get'
  })
}

// 新增黑名单
export function addBlacklist(data) {
  return request({
    url: '/master/blacklist',
    method: 'post',
    data: data
  })
}

// 删除黑名单
export function delBlacklist(blacklistId) {
  return request({
    url: '/master/blacklist/' + blacklistId,
    method: 'delete'
  })
}
