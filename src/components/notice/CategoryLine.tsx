import type { Notice } from '../../types/notice'

const TYPE_LABEL = { recruit: '모집', program: '비교과' } as const

export default function CategoryLine({ notice }: { notice: Notice }) {
  return (
    <p className="text-caption text-text">
      {[TYPE_LABEL[notice.type], ...notice.categories].join(' · ')}
    </p>
  )
}
