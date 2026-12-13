import { useOptions } from '../../data/queries'
import type { Profile } from '../../types/profile'
import Chip from '../ui/Chip'
import Select from '../ui/Select'

type Props = {
  value: Profile
  onChange: (value: Profile) => void
}

const NONE = ''

const toNumber = (v: string) => (v === NONE ? null : Number(v))

export default function ProfileForm({ value, onChange }: Props) {
  const { keywords, departments, grades, semesters } = useOptions()
  const toggle = (keyword: string) =>
    onChange({
      ...value,
      keywords: value.keywords.includes(keyword)
        ? value.keywords.filter((k) => k !== keyword)
        : [...value.keywords, keyword],
    })

  return (
    <div className="flex flex-col gap-6">
      <fieldset>
        <legend className="mb-3 text-section font-bold">관심 키워드</legend>
        <div className="flex flex-wrap gap-2">
          {keywords.map((k) => (
            <Chip
              key={k}
              label={k}
              selected={value.keywords.includes(k)}
              onClick={() => toggle(k)}
            />
          ))}
        </div>
      </fieldset>

      <Select
        label="학과"
        value={value.department ?? NONE}
        options={[
          { value: NONE, label: '선택 안 함' },
          ...departments.map((d) => ({ value: d, label: d })),
        ]}
        onChange={(v) => onChange({ ...value, department: v === NONE ? null : v })}
      />

      <div className="grid grid-cols-2 gap-3">
        <Select
          label="학년"
          value={value.grade === null ? NONE : String(value.grade)}
          options={[
            { value: NONE, label: '선택 안 함' },
            ...grades.map((g) => ({ value: String(g), label: `${g}학년` })),
          ]}
          onChange={(v) => onChange({ ...value, grade: toNumber(v) })}
        />
        <Select
          label="학기"
          value={value.semester === null ? NONE : String(value.semester)}
          options={[
            { value: NONE, label: '선택 안 함' },
            ...semesters.map((s) => ({ value: String(s), label: `${s}학기` })),
          ]}
          onChange={(v) => onChange({ ...value, semester: toNumber(v) })}
        />
      </div>
    </div>
  )
}
