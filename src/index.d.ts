export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface SearchWebInput {
	/** 검색어(한글 가능, 1~200자). */
	query: string;
	/** naver·daum·google 중 선택(기본 셋 다). */
	sources?: unknown;
	/** 결과 수(1~30, 기본 10). */
	limit?: number;
	/** 특정 사이트로 좁히는 도메인(예: gov.kr). */
	site?: string;
	/** true 면 상위 결과 페이지 본문 Markdown 을 함께 받습니다(읽은 페이지 1건당 10P 추가). */
	with_content?: boolean;
	/** 본문을 읽을 결과 수(1~10, 기본 5). */
	scrape_limit?: number;
}
/** 여러 검색엔진 통합 검색 */
export function searchWeb(input: SearchWebInput, options?: ApickOptions): Promise<ApickResponse>;

export interface SearchSiteInput {
	/** 사이트 첫 화면 주소. */
	url: string;
	/** 찾을 문자열. */
	search: string;
	/** 본문을 가져올 페이지 수(1~10, 기본 3). */
	limit?: number;
}
/** 사이트 안 검색 */
export function searchSite(input: SearchSiteInput, options?: ApickOptions): Promise<ApickResponse>;

export interface DeepResearchInput {
	/** 조사할 질문(1~1000자). */
	query: string;
	/** 근거로 읽을 페이지 수(1~10, 기본 5). */
	max_urls?: number;
	/** 후속 검색 단계(1~3, 기본 1). */
	max_depth?: number;
	/** 답변 형식 지시(예: 표로 비교해 줘). */
	analysis_prompt?: string;
}
/** 출처를 단 딥 리서치 답변 */
export function deepResearch(input: DeepResearchInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	searchWeb(input: SearchWebInput, options?: ApickOptions): Promise<ApickResponse>;
	searchSite(input: SearchSiteInput, options?: ApickOptions): Promise<ApickResponse>;
	deepResearch(input: DeepResearchInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof searchWeb;
export default main;
