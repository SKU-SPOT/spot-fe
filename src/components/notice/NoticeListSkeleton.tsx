export default function NoticeListSkeleton() {
  return (
    <div aria-busy="true" aria-label="공지를 불러오는 중">
      <div className="mb-2 h-3.5 w-18 rounded bg-fill" />
      {[260, 220, 280, 200, 240].map((w) => (
        <div key={w} className="flex flex-col gap-2 border-b border-line py-4">
          <div className="h-3 w-[90px] rounded bg-fill" />
          <div className="h-[18px] rounded bg-fill" style={{ width: w }} />
          <div className="h-3 w-[150px] rounded bg-fill" />
        </div>
      ))}
    </div>
  )
}
