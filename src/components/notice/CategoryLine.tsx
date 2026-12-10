import { SCOPE_LABEL } from '../../constants/options'
import type { Notice } from '../../types/notice'

export default function CategoryLine({ notice }: { notice: Notice }) {
  const scope = notice.scope ? SCOPE_LABEL[notice.scope] : null
  return (
    <p className="text-caption text-text">
      {[scope, notice.source.name, ...notice.categories].filter(Boolean).join(' · ')}
    </p>
  )
}
