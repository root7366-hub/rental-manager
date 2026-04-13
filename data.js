// 서울 지역별 예상 임대료 참고 데이터 (2026년 기준 시세 참고)
const rentData = [
  // 강남권
  { gu:'강남구', type:'원룸', deposit:1000, monthly:70, maintenance:8, area:'20~25㎡' },
  { gu:'강남구', type:'다중주택', deposit:2000, monthly:85, maintenance:10, area:'30~40㎡' },
  { gu:'강남구', type:'다가구', deposit:5000, monthly:100, maintenance:12, area:'40~60㎡' },
  { gu:'서초구', type:'원룸', deposit:1000, monthly:65, maintenance:7, area:'18~23㎡' },
  { gu:'서초구', type:'다중주택', deposit:1500, monthly:75, maintenance:9, area:'28~38㎡' },
  { gu:'서초구', type:'다가구', deposit:4000, monthly:90, maintenance:11, area:'35~55㎡' },
  { gu:'송파구', type:'원룸', deposit:500, monthly:55, maintenance:7, area:'18~22㎡' },
  { gu:'송파구', type:'다중주택', deposit:1000, monthly:65, maintenance:8, area:'25~35㎡' },
  { gu:'송파구', type:'다가구', deposit:3000, monthly:80, maintenance:10, area:'35~50㎡' },
  // 용산·마포·성동
  { gu:'용산구', type:'원룸', deposit:500, monthly:60, maintenance:7, area:'18~22㎡' },
  { gu:'용산구', type:'다가구', deposit:3000, monthly:80, maintenance:10, area:'35~50㎡' },
  { gu:'마포구', type:'원룸', deposit:500, monthly:55, maintenance:6, area:'18~22㎡' },
  { gu:'마포구', type:'다중주택', deposit:1000, monthly:60, maintenance:8, area:'25~33㎡' },
  { gu:'마포구', type:'다가구', deposit:2000, monthly:70, maintenance:9, area:'33~50㎡' },
  { gu:'성동구', type:'원룸', deposit:500, monthly:50, maintenance:6, area:'17~22㎡' },
  { gu:'성동구', type:'다가구', deposit:2000, monthly:65, maintenance:8, area:'33~48㎡' },
  // 영등포·동작·관악
  { gu:'영등포구', type:'원룸', deposit:300, monthly:45, maintenance:5, area:'16~20㎡' },
  { gu:'영등포구', type:'다가구', deposit:1500, monthly:55, maintenance:7, area:'30~45㎡' },
  { gu:'동작구', type:'원룸', deposit:300, monthly:42, maintenance:5, area:'16~20㎡' },
  { gu:'동작구', type:'다가구', deposit:1500, monthly:55, maintenance:7, area:'30~45㎡' },
  { gu:'관악구', type:'원룸', deposit:200, monthly:35, maintenance:4, area:'14~18㎡' },
  { gu:'관악구', type:'다중주택', deposit:500, monthly:40, maintenance:5, area:'20~28㎡' },
  { gu:'관악구', type:'다가구', deposit:1000, monthly:50, maintenance:6, area:'28~40㎡' },
  // 강서·양천·구로
  { gu:'강서구', type:'원룸', deposit:300, monthly:38, maintenance:5, area:'16~20㎡' },
  { gu:'강서구', type:'다가구', deposit:1000, monthly:50, maintenance:7, area:'28~42㎡' },
  { gu:'양천구', type:'원룸', deposit:300, monthly:40, maintenance:5, area:'16~20㎡' },
  { gu:'구로구', type:'원룸', deposit:200, monthly:33, maintenance:4, area:'14~18㎡' },
  { gu:'구로구', type:'다가구', deposit:1000, monthly:45, maintenance:6, area:'28~40㎡' },
  // 노원·도봉·강북
  { gu:'노원구', type:'원룸', deposit:200, monthly:30, maintenance:4, area:'14~18㎡' },
  { gu:'노원구', type:'다가구', deposit:500, monthly:40, maintenance:5, area:'25~38㎡' },
  { gu:'도봉구', type:'원룸', deposit:200, monthly:28, maintenance:3, area:'14~17㎡' },
  { gu:'강북구', type:'원룸', deposit:200, monthly:28, maintenance:3, area:'14~17㎡' },
  { gu:'강북구', type:'다가구', deposit:500, monthly:38, maintenance:5, area:'25~38㎡' },
  // 중구·종로·서대문·은평
  { gu:'중구', type:'원룸', deposit:500, monthly:50, maintenance:6, area:'16~20㎡' },
  { gu:'종로구', type:'원룸', deposit:500, monthly:48, maintenance:6, area:'16~20㎡' },
  { gu:'서대문구', type:'원룸', deposit:300, monthly:38, maintenance:5, area:'15~19㎡' },
  { gu:'서대문구', type:'다가구', deposit:1000, monthly:48, maintenance:6, area:'28~40㎡' },
  { gu:'은평구', type:'원룸', deposit:200, monthly:32, maintenance:4, area:'14~18㎡' },
  { gu:'은평구', type:'다가구', deposit:500, monthly:42, maintenance:5, area:'25~38㎡' },
  // 광진·동대문·성북·중랑
  { gu:'광진구', type:'원룸', deposit:300, monthly:45, maintenance:5, area:'16~20㎡' },
  { gu:'동대문구', type:'원룸', deposit:200, monthly:35, maintenance:4, area:'14~18㎡' },
  { gu:'성북구', type:'원룸', deposit:200, monthly:33, maintenance:4, area:'14~18㎡' },
  { gu:'중랑구', type:'원룸', deposit:200, monthly:28, maintenance:3, area:'14~17㎡' },
  // 강동·금천
  { gu:'강동구', type:'원룸', deposit:300, monthly:40, maintenance:5, area:'16~20㎡' },
  { gu:'강동구', type:'다가구', deposit:1500, monthly:55, maintenance:7, area:'30~45㎡' },
  { gu:'금천구', type:'원룸', deposit:200, monthly:30, maintenance:4, area:'14~17㎡' },
];

// 샘플 세입자 데이터
const sampleTenants = [
  { id:'t1', name:'김민수', phone:'010-1234-5678', building:'행복빌라', room:'201호', type:'원룸', deposit:500, monthly:45, maintenance:5, start:'2025-03-01', end:'2027-02-28', memo:'반려동물 없음', payStatus:'paid' },
  { id:'t2', name:'이서연', phone:'010-2345-6789', building:'행복빌라', room:'302호', type:'다가구', deposit:2000, monthly:65, maintenance:8, start:'2025-06-15', end:'2027-06-14', memo:'주차 1대', payStatus:'paid' },
  { id:'t3', name:'박지훈', phone:'010-3456-7890', building:'푸른하늘', room:'101호', type:'원룸', deposit:300, monthly:35, maintenance:4, start:'2024-09-01', end:'2026-08-31', memo:'', payStatus:'overdue' },
  { id:'t4', name:'최유진', phone:'010-4567-8901', building:'푸른하늘', room:'203호', type:'다중주택', deposit:1000, monthly:50, maintenance:6, start:'2025-01-01', end:'2026-04-30', memo:'계약 연장 협의 중', payStatus:'paid' },
  { id:'t5', name:'정하은', phone:'010-5678-9012', building:'해오름', room:'501호', type:'다가구', deposit:3000, monthly:80, maintenance:10, start:'2025-11-01', end:'2027-10-31', memo:'', payStatus:'paid' },
  { id:'t6', name:'강도윤', phone:'010-6789-0123', building:'해오름', room:'302호', type:'원룸', deposit:500, monthly:40, maintenance:5, start:'2024-05-01', end:'2026-04-30', memo:'퇴실 예정', payStatus:'paid' },
  { id:'t7', name:'윤서준', phone:'010-7890-1234', building:'행복빌라', room:'103호', type:'원룸', deposit:500, monthly:45, maintenance:5, start:'2025-08-01', end:'2027-07-31', memo:'', payStatus:'overdue' },
];
