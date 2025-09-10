import React from 'react'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  icon?: string
  dot?: boolean
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  size = 'md',
  className = '',
  icon,
  dot = false
}) => {
  const baseClasses = 'badge-base inline-flex items-center font-medium rounded-full'
  
  const variantClasses = {
    default: 'badge-default',
    primary: 'badge-primary',
    secondary: 'badge-secondary',
    success: 'badge-success',
    warning: 'badge-warning',
    danger: 'badge-danger',
    info: 'badge-info'
  }
  
  const sizeClasses = {
    sm: 'badge-sm px-2 py-0.5 text-xs',
    md: 'badge-md px-2.5 py-1 text-sm',
    lg: 'badge-lg px-3 py-1.5 text-sm'
  }

  if (dot) {
    return (
      <span className={`badge-dot ${variantClasses[variant]} ${className}`} />
    )
  }
  
  return (
    <span className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}>
      {icon && <span className="badge-icon mr-1">{icon}</span>}
      {children}
    </span>
  )
}

interface StatusBadgeProps {
  status: 'pending' | 'in-progress' | 'completed' | 'failed' | 'on-hold'
  className?: string
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className = '' }) => {
  const statusConfig = {
    pending: { variant: 'warning' as const, icon: '⏳', label: 'Pending' },
    'in-progress': { variant: 'info' as const, icon: '⚡', label: 'In Progress' },
    completed: { variant: 'success' as const, icon: '✓', label: 'Completed' },
    failed: { variant: 'danger' as const, icon: '✗', label: 'Failed' },
    'on-hold': { variant: 'default' as const, icon: '⏸️', label: 'On Hold' }
  }
  
  const config = statusConfig[status]
  
  return (
    <Badge 
      variant={config.variant} 
      icon={config.icon}
      className={className}
    >
      {config.label}
    </Badge>
  )
}