import { useState, useEffect } from 'react'
import api from './api/axios'

const GOAL = 2000

function App() {
  const [intakes, setIntakes] = useState([])
  const [totalAmount, setTotalAmount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [adding, setAdding] = useState(false)
  const [deletingId, setDeletingId] = useState(null)

  const progress = Math.min((totalAmount / GOAL) * 100, 100)
  const goalReached = totalAmount >= GOAL

  // 오늘의 섭취 기록 조회
  const fetchTodayIntakes = async () => {
    try {
      const { data } = await api.get('/water-intakes/today')
      setIntakes(data.data)
      setTotalAmount(data.total_amount)
    } catch (err) {
      console.error('데이터 조회 실패:', err)
      alert('데이터를 불러오는데 실패했습니다.')
    } finally {
      setLoading(false)
    }
  }

  // 새로운 섭취 기록 추가
  const addIntake = async (amount) => {
    setAdding(true)
    try {
      await api.post('/water-intakes', { amount })
      await fetchTodayIntakes()
    } catch (err) {
      console.error('기록 추가 실패:', err)
      alert('기록 추가에 실패했습니다.')
    } finally {
      setAdding(false)
    }
  }

  // 섭취 기록 삭제
  const deleteIntake = async (id) => {
    if (!window.confirm('이 기록을 삭제하시겠습니까?')) return

    setDeletingId(id)
    try {
      await api.delete(`/water-intakes/${id}`)
      await fetchTodayIntakes()
    } catch (err) {
      console.error('기록 삭제 실패:', err)
      alert('기록 삭제에 실패했습니다.')
    } finally {
      setDeletingId(null)
    }
  }

  // 시간 포맷팅 (오전/오후 HH:MM)
  const formatTime = (dateStr) => {
    return new Date(dateStr).toLocaleTimeString('ko-KR', {
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  useEffect(() => {
    fetchTodayIntakes()
  }, [])

  // 로딩 화면
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4 animate-bounce">💧</div>
          <p className="text-blue-500 text-lg">로딩 중...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-md mx-auto px-4 py-8">
        {/* 헤더 */}
        <h1 className="text-2xl font-bold text-center text-blue-900 mb-6">
          💧 오늘의 물 섭취량 트래커
        </h1>

        {/* 목표 달성 축하 배너 */}
        {goalReached && (
          <div className="bg-green-50 border border-green-200 rounded-2xl p-4 mb-6 text-center animate-fade-in">
            <p className="text-green-700 font-semibold text-lg">
              🎉 오늘의 목표를 달성했습니다!
            </p>
            <p className="text-green-500 text-sm mt-1">
              훌륭해요! 꾸준히 수분을 섭취하세요.
            </p>
          </div>
        )}

        {/* 메인 카드 - 총 섭취량 및 진행률 */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <p className="text-sm text-gray-500 text-center mb-2">
            목표: {GOAL}ml
          </p>

          <p className={`text-4xl font-bold text-center mb-4 transition-colors duration-500 ${goalReached ? 'text-green-500' : 'text-blue-600'}`}>
            {totalAmount}ml
            <span className="text-lg text-gray-400 font-normal">
              {' '}/ {GOAL}ml
            </span>
          </p>

          {/* 진행률 바 */}
          <div className="w-full bg-gray-100 rounded-full h-5 mb-2 overflow-hidden">
            <div
              className={`h-5 rounded-full transition-all duration-700 ease-out ${
                goalReached
                  ? 'bg-gradient-to-r from-green-400 to-emerald-500'
                  : 'bg-gradient-to-r from-blue-400 to-blue-600'
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-xs text-gray-400 text-right">
            {Math.round(progress)}%
          </p>
        </div>

        {/* 빠른 추가 버튼 */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h2 className="text-sm font-semibold text-gray-700 mb-3">
            빠른 추가
          </h2>
          <div className="grid grid-cols-3 gap-3">
            {[250, 500, 750].map((amount) => (
              <button
                key={amount}
                onClick={() => addIntake(amount)}
                disabled={adding}
                className="bg-blue-500 hover:bg-blue-600 active:scale-95 disabled:bg-blue-300 text-white font-semibold py-4 rounded-xl transition-all duration-150 cursor-pointer disabled:cursor-not-allowed"
              >
                {adding ? '...' : `${amount}ml`}
              </button>
            ))}
          </div>
        </div>

        {/* 기록 목록 */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-sm font-semibold text-gray-700 mb-3">
            오늘의 기록
            {intakes.length > 0 && (
              <span className="text-gray-400 font-normal ml-2">
                ({intakes.length}건)
              </span>
            )}
          </h2>

          {intakes.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-4xl mb-3">🥤</p>
              <p className="text-gray-400">아직 기록이 없습니다.</p>
              <p className="text-gray-300 text-sm mt-1">
                물을 마시고 위의 버튼을 눌러보세요!
              </p>
            </div>
          ) : (
            <ul className="space-y-2">
              {intakes.map((intake) => (
                <li
                  key={intake.id}
                  className="flex items-center justify-between bg-blue-50 rounded-xl px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-blue-300">💧</span>
                    <div>
                      <span className="font-semibold text-blue-700">
                        {intake.amount}ml
                      </span>
                      <span className="text-sm text-gray-400 ml-2">
                        {formatTime(intake.recorded_at)}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => deleteIntake(intake.id)}
                    disabled={deletingId === intake.id}
                    className="text-gray-300 hover:text-red-500 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed p-1"
                    title="기록 삭제"
                  >
                    {deletingId === intake.id ? '...' : '🗑️'}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
