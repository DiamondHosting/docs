export const apiSections = [
  { href: '/docs/client-api/servers', title: '伺服器管理', description: '伺服器資訊、資源監控、電源與控制台操作' },
  { href: '/docs/client-api/files', title: '檔案管理', description: '瀏覽、讀寫、上下載、壓縮與權限管理' },
  { href: '/docs/client-api/databases', title: '資料庫管理', description: '建立資料庫、更新密碼與刪除資源' },
  { href: '/docs/client-api/backups', title: '備份管理', description: '建立、下載、鎖定、還原與刪除備份' },
  { href: '/docs/client-api/schedules', title: '排程任務', description: '建立排程、管理任務與立即執行' },
  { href: '/docs/client-api/network', title: '網路管理', description: '分配連接埠、主連接埠與備註設定' },
  { href: '/docs/client-api/users', title: '副使用者管理', description: '邀請成員、調整權限與移除使用者' },
  { href: '/docs/client-api/extensions', title: '子網域', description: '子網域與 DNS 綁定管理' },
  { href: '/docs/client-api/minecraft', title: 'Minecraft API', description: '模組包、版本切換、日誌與玩家管理' },
] as const;
