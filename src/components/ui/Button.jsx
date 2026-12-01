import { Link } from 'react-router-dom'

const variants = { primary: '', pink: 'btn-pink', sun: 'btn-sun', cream: 'btn-cream', dark: 'btn-dark' }
const sizes = { sm: 'px-4 py-2 text-sm', md: 'px-6 py-3 text-base', lg: 'px-8 py-4 text-lg' }

export default function Button({ to, variant = 'primary', size = 'md', className = '', children, ...props }) {
  const classes = `btn-chunk ${variants[variant]} ${sizes[size]} ${className}`
  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}
