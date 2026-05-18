import {
  Bell,
  CalendarDays,
  FileText,
  Info,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react'

export const loginHighlights = [
  {
    icon: ShieldCheck,
    title: 'Acceso ordenado',
    text: 'Ingreso por rol para recorrer la interfaz del portal.',
  },
  {
    icon: FileText,
    title: 'Pantallas unificadas',
    text: 'Misma línea visual para formularios, tablas y paneles.',
  },
  {
    icon: MessageSquare,
    title: 'Canal institucional',
    text: 'Espacio previsto para avisos y seguimiento documental.',
  },
]

export const loginNotices = [
  {
    icon: CalendarDays,
    title: 'Avisos del portal',
    text: 'Aquí se mostrarán comunicados y recordatorios cuando el contenido del portal quede definido.',
  },
  {
    icon: Info,
    title: 'Modo visual',
    text: 'La navegación actual es referencial y no registra información.',
  },
]

export const loginSupport = {
  title: 'Avisos del portal',
  detail: 'La información de contacto se incorporará cuando el canal de soporte esté definido.',
  titleIcon: Bell,
}
