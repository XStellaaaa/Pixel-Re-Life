'use client';

/**
 * MapControls - 地图控制组件
 * 提供返回建造模式、显示信息等功能
 */
export default function MapControls() {
  return (
    <div className="flex flex-col gap-3">
      {/* 返回建造模式按钮 */}
      <a
        href="/test/builder"
        className="pointer-events-auto block"
      >
        <div className="bg-[#E67E22] hover:bg-[#D35400] text-white font-bold py-3 px-6 border-b-4 border-[#A04000] active:border-b-0 active:translate-y-1 transition-all rounded-lg text-center cursor-pointer">
          <div className="text-3xl mb-2">🔨</div>
          <p className="text-lg">建造模式</p>
        </div>
      </a>

      {/* 帮助按钮 */}
      <button
        className="pointer-events-auto bg-[#E67E22] hover:bg-[#D35400] text-white font-bold py-3 px-6 border-b-4 border-[#A04000] active:border-b-0 active:translate-y-1 transition-all rounded-lg"
      >
        <div className="text-3xl mb-2">ℹ️</div>
        <p className="text-lg">帮助</p>
      </button>
    </div>
  );
}
