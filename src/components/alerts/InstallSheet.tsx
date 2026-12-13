import Button from '../ui/Button'
import BottomSheet from '../ui/BottomSheet'

const STEPS = [
  '사파리 아래쪽의 공유 버튼을 누릅니다.',
  '홈 화면에 추가를 누릅니다.',
  '홈 화면의 SPOT을 열고 알림을 켭니다.',
]

export default function InstallSheet({ onClose }: { onClose: () => void }) {
  return (
    <BottomSheet title="홈 화면에 추가해 주세요" onClose={onClose}>
      <p className="text-body text-text-sub">
        아이폰은 홈 화면에 추가한 SPOT에서만 알림을 받을 수 있습니다.
      </p>
      <ol className="flex flex-col gap-3 py-1">
        {STEPS.map((step, i) => (
          <li key={step} className="flex items-center gap-3 text-body">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-fill text-caption font-bold">
              {i + 1}
            </span>
            {step}
          </li>
        ))}
      </ol>
      <p className="text-caption text-text-sub">iOS 16.4 이상에서 지원합니다.</p>
      <Button full onClick={onClose}>
        확인
      </Button>
    </BottomSheet>
  )
}
