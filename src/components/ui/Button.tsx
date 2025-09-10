import React from 'react'

interface ButtonProps {
  children: React.ReactNode
  onClick?: () => void
  disabled?: boolean
  loading?: boolean
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'success' | 'warning'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  icon?: string
  iconPosition?: 'left' | 'right'
  fullWidth?: boolean
  className?: string
  type?: 'button' | 'submit' | 'reset'
}

export const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  disabled = false,
  loading = false,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  fullWidth = false,
  className = '',
  type = 'button'
}) => {
  const baseClasses = 'btn-base inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2'
  
  const variantClasses = {
    primary: 'btn-primary',
    secondary: 'btn-secondary', 
    ghost: 'btn-ghost',
    danger: 'btn-danger',
    success: 'btn-success',
    warning: 'btn-warning'
  }
  
  const sizeClasses = {
    sm: 'btn-sm px-3 py-1.5 text-sm rounded-md',
    md: 'btn-md px-4 py-2 text-sm rounded-lg',
    lg: 'btn-lg px-6 py-3 text-base rounded-lg',
    xl: 'btn-xl px-8 py-4 text-lg rounded-xl'
  }
  
  const widthClass = fullWidth ? 'w-full' : ''
  const disabledClass = disabled || loading ? 'btn-disabled' : ''
  
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${widthClass} ${disabledClass} ${className}`}
    >
      {loading && (
        <span className="btn-spinner mr-2">
          <div className="spinner" />
        </span>
      )}
      
      {icon && iconPosition === 'left' && !loading && (
        <span className="btn-icon-left mr-2">{icon}</span>
      )}
      
      <span className="btn-text">{children}</span>
      
      {icon && iconPosition === 'right' && !loading && (
        <span className="btn-icon-right ml-2">{icon}</span>
      )}
    </button>
  )
}