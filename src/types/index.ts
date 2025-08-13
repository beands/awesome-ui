import { ReactNode, ButtonHTMLAttributes, InputHTMLAttributes, HTMLAttributes } from 'react'

/**
 * Базовые типы для всех компонентов
 */
export interface BaseComponentProps {
  className?: string
  children?: ReactNode
}

/**
 * Типы для кнопок
 */
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  icon?: ReactNode
  iconPosition?: 'left' | 'right'
}

/**
 * Типы для полей ввода
 */
export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  variant?: 'default' | 'filled' | 'outline'
}

/**
 * Типы для карточек
 */
export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  title?: string
  subtitle?: string
  header?: ReactNode
  footer?: ReactNode
  hoverable?: boolean
  bordered?: boolean
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl'
}

/**
 * Типы для навигации
 */
export interface NavigationProps extends BaseComponentProps {
  items: NavigationItem[]
  orientation?: 'horizontal' | 'vertical'
  variant?: 'default' | 'pills' | 'tabs'
}

export interface NavigationItem {
  id: string
  label: string
  href?: string
  icon?: ReactNode
  active?: boolean
  disabled?: boolean
  children?: NavigationItem[]
}

/**
 * Типы для вкладок
 */
export interface TabsProps extends BaseComponentProps {
  items: TabItem[]
  defaultActiveTab?: string
  onChange?: (activeTab: string) => void
  variant?: 'default' | 'pills' | 'underline'
  orientation?: 'horizontal' | 'vertical'
}

export interface TabItem {
  id: string
  label: string
  content: ReactNode
  disabled?: boolean
  icon?: ReactNode
}

/**
 * Типы для форм
 */
export interface FormProps extends BaseComponentProps {
  onSubmit?: (data: any) => void
  initialValues?: Record<string, any>
  validationSchema?: any
  layout?: 'vertical' | 'horizontal' | 'inline'
}

/**
 * Типы для модальных окон
 */
export interface ModalProps extends BaseComponentProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
  closeOnOverlayClick?: boolean
  closeOnEscape?: boolean
}

/**
 * Типы для уведомлений
 */
export interface NotificationProps extends BaseComponentProps {
  type?: 'success' | 'error' | 'warning' | 'info'
  title?: string
  message: string
  duration?: number
  closable?: boolean
  onClose?: () => void
}

/**
 * Типы для тем
 */
export interface Theme {
  name: string
  colors: {
    primary: string
    secondary: string
    accent: string
    background: string
    surface: string
    text: string
    textSecondary: string
    border: string
    error: string
    warning: string
    success: string
    info: string
  }
  spacing: {
    xs: string
    sm: string
    md: string
    lg: string
    xl: string
  }
  borderRadius: {
    sm: string
    md: string
    lg: string
    xl: string
  }
  shadows: {
    sm: string
    md: string
    lg: string
    xl: string
  }
}

/**
 * Типы для конфигурации
 */
export interface AwesomeUIConfig {
  theme: Theme
  locale: string
  components: {
    [key: string]: any
  }
}
