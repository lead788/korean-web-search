'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	searchWeb: { path: "/rest/web_search", method: "POST" },
	searchSite: { path: "/rest/web_site_search", method: "POST" },
	deepResearch: { path: "/rest/web_research", method: "POST" },
};

/** 여러 검색엔진 통합 검색 */
function searchWeb(input, options) {
	return request(OPS.searchWeb, input, options);
}

/** 사이트 안 검색 */
function searchSite(input, options) {
	return request(OPS.searchSite, input, options);
}

/** 출처를 단 딥 리서치 답변 */
function deepResearch(input, options) {
	return request(OPS.deepResearch, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		searchWeb: bind(searchWeb),
		searchSite: bind(searchSite),
		deepResearch: bind(deepResearch),
	};
}

module.exports = searchWeb;
module.exports.default = searchWeb;
Object.assign(module.exports, { searchWeb, searchSite, deepResearch, createClient, ApickError });
