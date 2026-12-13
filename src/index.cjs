'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	searchWeb: { path: "/rest/web_search", method: "POST" },
	getSearchJob: { path: "/rest/web_jobs/status", method: "GET" },
	searchSite: { path: "/rest/web_site_search", method: "POST" },
};

/** 여러 검색엔진 통합 검색 */
function searchWeb(input, options) {
	return request(OPS.searchWeb, input, options);
}

/** 검색 결과 조회 */
function getSearchJob(input, options) {
	return request(OPS.getSearchJob, input, options);
}

/** 사이트 안 검색 */
function searchSite(input, options) {
	return request(OPS.searchSite, input, options);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForSearch(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getSearchJob({ job_id: id }, opts);
	}, opts);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		searchWeb: bind(searchWeb),
		getSearchJob: bind(getSearchJob),
		searchSite: bind(searchSite),
		waitForSearch: function (id, options) { return waitForSearch(id, Object.assign({}, base, options)); },
	};
}

module.exports = searchWeb;
module.exports.default = searchWeb;
Object.assign(module.exports, { searchWeb, getSearchJob, searchSite, waitForSearch, createClient, ApickError });
