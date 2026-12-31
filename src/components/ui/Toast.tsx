
import { CheckCircle2, AlertCircle, X } from 'lucide-react'

interface ToastProps {
  message: string
  type: 'success' | 'error'
  onClose: () => void
}

function Toast({ message, type, onClose }: ToastProps) {
  const isSuccess = type === 'success'

  return (
    <div
      className={`fixed right-5 top-5 z-50 flex items-center gap-3 rounded-lg border p-4 shadow-lg ${
        isSuccess
          ? 'border-green-200 bg-green-50 text-green-700'
          : 'border-red-200 bg-red-50 text-red-700'
      }`}
      role="alert"
    >
      {isSuccess ? (
        <CheckCircle2 size={22} />
      ) : (
        <AlertCircle size={22} />
      )}

      <p className="text-sm font-medium">{message}</p>

      <button
        type="button"
        onClick={onClose}
        className="ml-2 rounded p-1 hover:bg-black/5"
        aria-label="Close notification"
      >
        <X size={18} />
      </button>
    </div>
  )
}

export default Toast
