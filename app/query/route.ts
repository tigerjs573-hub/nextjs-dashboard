// 14장 실습: 라우터 핸들러로 데이터베이스 쿼리 실행 (주석 제거, 안내 메시지 줄 삭제)
// localhost:3000/query 에 접속하면 결과를 JSON으로 볼 수 있다.
import postgres from 'postgres';

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

// amount가 666인 인보이스의 금액과 고객 이름을 가져온다
async function listInvoices() {
  const data = await sql`
    SELECT invoices.amount, customers.name
    FROM invoices
    JOIN customers ON invoices.customer_id = customers.id
    WHERE invoices.amount = 666;
  `;

  return data;
}

export async function GET() {
  try {
    return Response.json(await listInvoices());
  } catch (error) {
    return Response.json({ error }, { status: 500 });
  }
}
