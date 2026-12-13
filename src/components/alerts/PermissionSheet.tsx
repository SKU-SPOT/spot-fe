import Button from '../ui/Button'
import BottomSheet from '../ui/BottomSheet'

const TYPES = [
  ['새 공지', '하루 한 번, 맞는 공지가 새로 올라왔을 때'],
  ['마감 3일 전', '마감일이 적힌 공지만'],
  ['마감 1일 전', '마감일이 적힌 공지만'],
] as const

type Props = {
  onAllow: () => void
  onClose: () => void
}

export default function PermissionSheet({ onAllow, onClose }: Props) {
  return (
    <BottomSheet title="마감 알림을 받을까요?" onClose={onClose}>
      <p className="text-body text-text-sub">내 조건과 관심 키워드에 맞는 공지만 알려 드립니다.</p>
      <ul>
        {TYPES.map(([title, desc]) => (
          <li key={title} className="flex flex-col gap-0.5 border-b border-line py-3">
            <span className="text-body font-medium">{title}</span>
            <span className="text-caption text-text-sub">{desc}</span>
          </li>
        ))}
      </ul>
      <p className="text-caption text-text-sub">허용을 누르면 브라우저가 알림 권한을 묻습니다.</p>
      <div className="flex flex-col gap-2">
        <Button full onClick={onAllow}>
          알림 허용
        </Button>
        <Button full variant="secondary" onClick={onClose}>
          나중에
        </Button>
      </div>
    </BottomSheet>
  )
}
