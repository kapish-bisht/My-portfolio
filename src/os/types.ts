export type AppId = 'about' | 'experience' | 'skills' | 'projects' | 'education' | 'contact' | 'terminal'

export type OsWindow = {
  id: AppId
  title: string
  icon: string
  status: 'open' | 'minimized'
  minimized: boolean
  maximized: boolean
  z: number
  x: number
  y: number
}
