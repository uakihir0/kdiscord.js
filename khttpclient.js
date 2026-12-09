(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js', './ktor-ktor-io.js', './ktor-ktor-http.js', './ktor-ktor-client-core.js', './ktor-ktor-utils.js', './kotlinx-serialization-kotlinx-serialization-json.js', './kotlinx-coroutines-core.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'), require('./ktor-ktor-io.js'), require('./ktor-ktor-http.js'), require('./ktor-ktor-client-core.js'), require('./ktor-ktor-utils.js'), require('./kotlinx-serialization-kotlinx-serialization-json.js'), require('./kotlinx-coroutines-core.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'khttpclient'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'khttpclient'.");
    }
    if (typeof globalThis['ktor-ktor-io'] === 'undefined') {
      throw new Error("Error loading module 'khttpclient'. Its dependency 'ktor-ktor-io' was not found. Please, check whether 'ktor-ktor-io' is loaded prior to 'khttpclient'.");
    }
    if (typeof globalThis['ktor-ktor-http'] === 'undefined') {
      throw new Error("Error loading module 'khttpclient'. Its dependency 'ktor-ktor-http' was not found. Please, check whether 'ktor-ktor-http' is loaded prior to 'khttpclient'.");
    }
    if (typeof globalThis['ktor-ktor-client-core'] === 'undefined') {
      throw new Error("Error loading module 'khttpclient'. Its dependency 'ktor-ktor-client-core' was not found. Please, check whether 'ktor-ktor-client-core' is loaded prior to 'khttpclient'.");
    }
    if (typeof globalThis['ktor-ktor-utils'] === 'undefined') {
      throw new Error("Error loading module 'khttpclient'. Its dependency 'ktor-ktor-utils' was not found. Please, check whether 'ktor-ktor-utils' is loaded prior to 'khttpclient'.");
    }
    if (typeof globalThis['kotlinx-serialization-kotlinx-serialization-json'] === 'undefined') {
      throw new Error("Error loading module 'khttpclient'. Its dependency 'kotlinx-serialization-kotlinx-serialization-json' was not found. Please, check whether 'kotlinx-serialization-kotlinx-serialization-json' is loaded prior to 'khttpclient'.");
    }
    if (typeof globalThis['kotlinx-coroutines-core'] === 'undefined') {
      throw new Error("Error loading module 'khttpclient'. Its dependency 'kotlinx-coroutines-core' was not found. Please, check whether 'kotlinx-coroutines-core' is loaded prior to 'khttpclient'.");
    }
    globalThis.khttpclient = factory(typeof khttpclient === 'undefined' ? {} : khttpclient, globalThis['kotlin-kotlin-stdlib'], globalThis['ktor-ktor-io'], globalThis['ktor-ktor-http'], globalThis['ktor-ktor-client-core'], globalThis['ktor-ktor-utils'], globalThis['kotlinx-serialization-kotlinx-serialization-json'], globalThis['kotlinx-coroutines-core']);
  }
}(function (_, kotlin_kotlin, kotlin_io_ktor_ktor_io, kotlin_io_ktor_ktor_http, kotlin_io_ktor_ktor_client_core, kotlin_io_ktor_ktor_utils, kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json, kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core) {
  'use strict';
  //region block: imports
  var Unit$instance = kotlin_kotlin.$_$.d3;
  var staticInitializationFailureWithClassName = kotlin_kotlin.$_$.cc;
  var staticInitializationFailure = kotlin_kotlin.$_$.m9;
  var Enum = kotlin_kotlin.$_$.vf;
  var protoOf = kotlin_kotlin.$_$.bc;
  var initMetadataForClass = kotlin_kotlin.$_$.cb;
  var VOID = kotlin_kotlin.$_$.c;
  var toByteArray = kotlin_io_ktor_ktor_io.$_$.c1;
  var initMetadataForCompanion = kotlin_kotlin.$_$.db;
  var split = kotlin_kotlin.$_$.ge;
  var lastOrNull = kotlin_kotlin.$_$.l7;
  var ContentType$Text$getInstance = kotlin_io_ktor_ktor_http.$_$.f;
  var ContentType$Image$getInstance = kotlin_io_ktor_ktor_http.$_$.d;
  var ContentType$Video$getInstance = kotlin_io_ktor_ktor_http.$_$.g;
  var ContentType$ContentType_init_$Create$ = kotlin_io_ktor_ktor_http.$_$.o;
  var ContentType$Application$getInstance = kotlin_io_ktor_ktor_http.$_$.b;
  var CoroutineImpl = kotlin_kotlin.$_$.j9;
  var HttpClient = kotlin_io_ktor_ktor_client_core.$_$.k;
  var HttpRequestBuilder = kotlin_io_ktor_ktor_client_core.$_$.g;
  var url = kotlin_io_ktor_ktor_client_core.$_$.i;
  var toString = kotlin_kotlin.$_$.fc;
  var IllegalStateException$IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.r4;
  var URLBuilder = kotlin_io_ktor_ktor_http.$_$.i1;
  var takeFrom = kotlin_io_ktor_ktor_http.$_$.e2;
  var headers = kotlin_io_ktor_ktor_client_core.$_$.h;
  var timeout = kotlin_io_ktor_ktor_client_core.$_$.b;
  var ArrayList$ArrayList_init_$Create$ = kotlin_kotlin.$_$.i3;
  var ensureNotNull = kotlin_kotlin.$_$.vg;
  var ContentType$MultiPart$getInstance = kotlin_io_ktor_ktor_http.$_$.e;
  var contentType = kotlin_io_ktor_ktor_http.$_$.s1;
  var FormBuilder = kotlin_io_ktor_ktor_client_core.$_$.c;
  var Headers$Companion$getInstance = kotlin_io_ktor_ktor_http.$_$.h;
  var HeadersBuilder = kotlin_io_ktor_ktor_http.$_$.f1;
  var append = kotlin_io_ktor_ktor_http.$_$.m1;
  var copyToArray = kotlin_kotlin.$_$.s6;
  var formData = kotlin_io_ktor_ktor_client_core.$_$.f;
  var MultiPartFormDataContent = kotlin_io_ktor_ktor_client_core.$_$.e;
  var getKClass = kotlin_kotlin.$_$.vc;
  var arrayOf = kotlin_kotlin.$_$.rg;
  var createKType = kotlin_kotlin.$_$.tc;
  var TypeInfo = kotlin_io_ktor_ktor_utils.$_$.p;
  var OutgoingContent = kotlin_io_ktor_ktor_http.$_$.y;
  var NullBody$instance = kotlin_io_ktor_ktor_http.$_$.a;
  var Parameters$Companion$getInstance = kotlin_io_ktor_ktor_http.$_$.m;
  var ParametersBuilder = kotlin_io_ktor_ktor_http.$_$.h1;
  var FormDataContent = kotlin_io_ktor_ktor_client_core.$_$.d;
  var HttpMethod$Companion$getInstance = kotlin_io_ktor_ktor_http.$_$.j;
  var first = kotlin_kotlin.$_$.b7;
  var ByteArrayContent = kotlin_io_ktor_ktor_http.$_$.p;
  var HttpStatement = kotlin_io_ktor_ktor_client_core.$_$.j;
  var get_COROUTINE_SUSPENDED = kotlin_kotlin.$_$.r8;
  var closeFinally = kotlin_kotlin.$_$.sg;
  var initMetadataForCoroutine = kotlin_kotlin.$_$.eb;
  var LinkedHashMap$LinkedHashMap_init_$Create$ = kotlin_kotlin.$_$.r3;
  var toMap = kotlin_io_ktor_ktor_utils.$_$.h1;
  var PrimitiveClasses$getInstance = kotlin_kotlin.$_$.s2;
  var isByteArray = kotlin_kotlin.$_$.lb;
  var THROW_CCE = kotlin_kotlin.$_$.eg;
  var Json = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json.$_$.k;
  var decodeToString = kotlin_kotlin.$_$.id;
  var constructCallableReference = kotlin_kotlin.$_$.ta;
  var lazy = kotlin_kotlin.$_$.bh;
  var KProperty1 = kotlin_kotlin.$_$.ad;
  var getPropertyCallableRef = kotlin_kotlin.$_$.za;
  var isBlank = kotlin_kotlin.$_$.rd;
  var ProxyBuilder$instance = kotlin_io_ktor_ktor_client_core.$_$.a;
  var Url = kotlin_io_ktor_ktor_http.$_$.l1;
  var startsWith = kotlin_kotlin.$_$.he;
  var initMetadataForLambda = kotlin_kotlin.$_$.hb;
  var RuntimeException$RuntimeException_init_$Create$ = kotlin_kotlin.$_$.c5;
  var RuntimeException$RuntimeException_init_$Create$_0 = kotlin_kotlin.$_$.a5;
  var CoroutineScope = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.j1;
  var isInterface = kotlin_kotlin.$_$.rb;
  var launch = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.u1;
  var cancel = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.o1;
  var CompletableDeferred = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.d1;
  var Job$Key$instance = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.j;
  var Dispatchers$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.h;
  var SupervisorJob = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.m1;
  var CoroutineScope_0 = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.i1;
  //endregion
  //region block: pre-declaration
  initMetadataForClass(HttpParameter$Type, 'Type', VOID, Enum);
  initMetadataForCompanion(HttpParameter$Companion);
  initMetadataForClass(HttpParameter, 'HttpParameter');
  initMetadataForCoroutine(HttpRequest$$proceedCOROUTINE$, CoroutineImpl);
  initMetadataForClass(HttpRequest, 'HttpRequest', HttpRequest, VOID, VOID, [0, 1]);
  initMetadataForCoroutine(HttpResponse$Companion$$fromCOROUTINE$, CoroutineImpl);
  initMetadataForCompanion(HttpResponse$Companion, VOID, VOID, [1]);
  initMetadataForClass(HttpResponse, 'HttpResponse');
  initMetadataForLambda(WebsocketRequest$WebsocketRequest$textListener$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(WebsocketRequest$WebsocketRequest$bytesListener$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(WebsocketRequest$WebsocketRequest$start$lambda$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(WebsocketRequest$WebsocketRequest$start$lambda$slambda_1, CoroutineImpl, VOID, [1]);
  initMetadataForCoroutine(WebsocketRequest$$startCOROUTINE$, CoroutineImpl);
  initMetadataForClass(WebsocketRequest, 'WebsocketRequest', WebsocketRequest, VOID, VOID, [0, 1]);
  //endregion
  var HttpParameter$Type$static_init_state;
  function HttpParameter$Type$static_init() {
    var state = HttpParameter$Type$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(HttpParameter$Type);
    }
    HttpParameter$Type$static_init_state = 0;
    try {
      HttpParameter$Type$QUERY$instance = new HttpParameter$Type('QUERY', 0);
      HttpParameter$Type$PARAM$instance = new HttpParameter$Type('PARAM', 1);
      HttpParameter$Type$FILE$instance = new HttpParameter$Type('FILE', 2);
      HttpParameter$Type$JSON$instance = new HttpParameter$Type('JSON', 3);
    } catch ($p) {
      var reason = $p;
      HttpParameter$Type$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var HttpParameter$Type$QUERY$instance;
  var HttpParameter$Type$PARAM$instance;
  var HttpParameter$Type$FILE$instance;
  var HttpParameter$Type$JSON$instance;
  function HttpParameter$Type$QUERY$getInstance() {
    HttpParameter$Type$static_init();
    return HttpParameter$Type$QUERY$instance;
  }
  function HttpParameter$Type$PARAM$getInstance() {
    HttpParameter$Type$static_init();
    return HttpParameter$Type$PARAM$instance;
  }
  function HttpParameter$Type$FILE$getInstance() {
    HttpParameter$Type$static_init();
    return HttpParameter$Type$FILE$instance;
  }
  function HttpParameter$Type$JSON$getInstance() {
    HttpParameter$Type$static_init();
    return HttpParameter$Type$JSON$instance;
  }
  var HttpParameter$Companion$instance;
  function HttpParameter$Type(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function HttpParameter$Companion() {
  }
  protoOf(HttpParameter$Companion).u51 = function (key, value) {
    return new HttpParameter(HttpParameter$Type$QUERY$getInstance(), key, value);
  };
  protoOf(HttpParameter$Companion).v51 = function (key, value) {
    return new HttpParameter(HttpParameter$Type$PARAM$getInstance(), key, value);
  };
  protoOf(HttpParameter$Companion).w51 = function (key, fileName, fileBody) {
    return new HttpParameter(HttpParameter$Type$FILE$getInstance(), key, null, fileName, fileBody);
  };
  protoOf(HttpParameter$Companion).x51 = function (json) {
    return new HttpParameter(HttpParameter$Type$JSON$getInstance(), 'json', null, 'file.json', toByteArray(json));
  };
  function HttpParameter(type, key, value, fileName, fileBody) {
    value = value === VOID ? null : value;
    fileName = fileName === VOID ? null : fileName;
    fileBody = fileBody === VOID ? null : fileBody;
    this.y51_1 = type;
    this.z51_1 = key;
    this.a52_1 = value;
    this.b52_1 = fileName;
    this.c52_1 = fileBody;
  }
  protoOf(HttpParameter).d52 = function () {
    var tmp0_safe_receiver = this.b52_1;
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : split(tmp0_safe_receiver, ['.']);
    return tmp1_safe_receiver == null ? null : lastOrNull(tmp1_safe_receiver);
  };
  protoOf(HttpParameter).e52 = function () {
    switch (this.d52()) {
      case 'txt':
        return ContentType$Text$getInstance().g30_1;
      case 'html':
        return ContentType$Text$getInstance().j30_1;
      case 'css':
        return ContentType$Text$getInstance().h30_1;
      case 'csv':
        return ContentType$Text$getInstance().i30_1;
      case 'jpg':
      case 'jpeg':
        return ContentType$Image$getInstance().n2z_1;
      case 'png':
        return ContentType$Image$getInstance().p2z_1;
      case 'gif':
        return ContentType$Image$getInstance().k2z_1;
      case 'svg':
        return ContentType$Image$getInstance().q2z_1;
      case 'mpeg':
        return ContentType$Video$getInstance().r30_1;
      case 'mp4':
        return ContentType$Video$getInstance().s30_1;
      case 'mov':
        return ContentType$Video$getInstance().u30_1;
      case 'webm':
        return ContentType$ContentType_init_$Create$('video', 'webm');
      case 'json':
        return ContentType$Application$getInstance().l2y_1;
      case 'xml':
        return ContentType$Application$getInstance().r2y_1;
      case 'zip':
        return ContentType$Application$getInstance().u2y_1;
      case 'pdf':
        return ContentType$Application$getInstance().x2y_1;
    }
    return ContentType$Application$getInstance().o2y_1;
  };
  function HttpRequest$proceed($this, method, $completion) {
    return (new HttpRequest$$proceedCOROUTINE$($this, method, $completion)).u8();
  }
  function HttpRequest$canSendOnly($this, param) {
    if (param.y51_1.equals(HttpParameter$Type$JSON$getInstance()))
      return true;
    var tmp0_subject = param.e52();
    return tmp0_subject.equals(ContentType$Application$getInstance().l2y_1) ? true : tmp0_subject.equals(ContentType$Image$getInstance().n2z_1) ? true : tmp0_subject.equals(ContentType$Image$getInstance().p2z_1) ? true : tmp0_subject.equals(ContentType$Image$getInstance().k2z_1) ? true : tmp0_subject.equals(ContentType$Video$getInstance().r30_1) ? true : tmp0_subject.equals(ContentType$Video$getInstance().s30_1) ? true : tmp0_subject.equals(ContentType$Video$getInstance().u30_1) ? true : tmp0_subject.equals(ContentType$ContentType_init_$Create$('video', 'webm')) ? true : false;
  }
  function HttpRequest$HttpRequest$proceed$lambda($req) {
    return function ($this$HttpClient) {
      applySystemProxy($this$HttpClient);
      if ($req.i53_1) {
        applySkipSSLValidation($this$HttpClient);
      }
      $this$HttpClient.e3v_1 = $req.h53_1;
      return Unit$instance;
    };
  }
  function HttpRequest$HttpRequest$proceed$lambda_0($req) {
    return function ($this$headers) {
      // Inline function 'kotlin.collections.forEach' call
      // Inline function 'kotlin.collections.iterator' call
      var _iterator__ex2g4s = $req.e53_1.l1().t();
      while (_iterator__ex2g4s.u()) {
        var element = _iterator__ex2g4s.v();
        // Inline function 'kotlin.collections.component1' call
        var k = element.m1();
        // Inline function 'kotlin.collections.component2' call
        var v = element.n1();
        $this$headers.p2s(k, v);
      }
      return Unit$instance;
    };
  }
  function HttpRequest$HttpRequest$proceed$lambda_1($req) {
    return function ($this$timeout) {
      $this$timeout.d4k($req.j53_1);
      $this$timeout.e4k($req.k53_1);
      $this$timeout.f4k($req.l53_1);
      return Unit$instance;
    };
  }
  function HttpRequest$$proceedCOROUTINE$(_this__u8e3s4, method, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.n52_1 = _this__u8e3s4;
    this.o52_1 = method;
  }
  protoOf(HttpRequest$$proceedCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 9;
            this.u52_1 = this.n52_1;
            this.v52_1 = HttpClient(HttpRequest$HttpRequest$proceed$lambda(this.u52_1));
            this.m8_1 = 1;
            continue $sm;
          case 1:
            this.r52_1 = this.v52_1;
            this.q52_1 = null;
            this.m8_1 = 2;
            continue $sm;
          case 2:
            this.m8_1 = 3;
            continue $sm;
          case 3:
            this.n8_1 = 8;
            this.n8_1 = 7;
            var client = this.r52_1;
            var tmp0_safe_receiver = this.n52_1.b53_1;
            if (tmp0_safe_receiver == null)
              null;
            else {
              this.n52_1.e53_1.v2('Accept', tmp0_safe_receiver);
            }

            var tmp1_safe_receiver = this.n52_1.c53_1;
            if (tmp1_safe_receiver == null)
              null;
            else {
              var tmp0 = this.n52_1.e53_1;
              var key = 'User-Agent';
              tmp0.v2(key, tmp1_safe_receiver);
            }

            this.t52_1 = HttpResponse$Companion$getInstance();
            var this_0 = new HttpRequestBuilder();
            this_0.o3u_1 = this.o52_1;
            if (!(this.u52_1.a53_1 == null)) {
              var tmp0_0 = this.u52_1.a53_1;
              var tmp$ret$0 = Unit$instance;
              l$ret$1: do {
                if (tmp0_0 == null) {
                  var message = 'Required value was null.';
                  throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
                } else {
                  tmp$ret$0 = tmp0_0;
                  break l$ret$1;
                }
              }
               while (false);
              var tmp_0 = tmp$ret$0;
              takeFrom(this_0.n3u_1, URLBuilder(tmp_0));
            } else {
              url(this_0, this.u52_1.w52_1, this.u52_1.x52_1, this.u52_1.z52_1, this.u52_1.y52_1);
            }

            headers(this_0, HttpRequest$HttpRequest$proceed$lambda_0(this.u52_1));
            timeout(this_0, HttpRequest$HttpRequest$proceed$lambda_1(this.u52_1));
            if (!this.n52_1.f53_1 && !this.n52_1.g53_1 && this.u52_1.d53_1.e1() === 1 && HttpRequest$canSendOnly(this.n52_1, first(this.u52_1.d53_1))) {
              var param = first(this.u52_1.d53_1);
              var body = new ByteArrayContent(ensureNotNull(param.c52_1), param.e52());
              if (body == null) {
                this_0.q3u_1 = NullBody$instance;
                var tmp_1 = getKClass(ByteArrayContent);
                var tmp_2 = null instanceof ByteArrayContent;
                var tmp_3;
                try {
                  tmp_3 = createKType(getKClass(ByteArrayContent), arrayOf([]), false);
                } catch ($p) {
                  var tmp_4;
                  if ($p instanceof Error) {
                    var _unused_var__etf5q3 = $p;
                    tmp_4 = null;
                  } else {
                    throw $p;
                  }
                  tmp_3 = tmp_4;
                }
                this_0.i40(new TypeInfo(tmp_1, tmp_2, tmp_3));
              } else {
                if (body instanceof OutgoingContent) {
                  this_0.q3u_1 = body;
                  this_0.i40(null);
                } else {
                  this_0.q3u_1 = body;
                  var tmp_5 = getKClass(ByteArrayContent);
                  var tmp_6 = null instanceof ByteArrayContent;
                  var tmp_7;
                  try {
                    tmp_7 = createKType(getKClass(ByteArrayContent), arrayOf([]), false);
                  } catch ($p_0) {
                    var tmp_8;
                    if ($p_0 instanceof Error) {
                      var _unused_var__etf5q3_0 = $p_0;
                      tmp_8 = null;
                    } else {
                      throw $p_0;
                    }
                    tmp_7 = tmp_8;
                  }
                  this_0.i40(new TypeInfo(tmp_5, tmp_6, tmp_7));
                }
              }
            } else {
              if (this.o52_1.equals(HttpMethod$Companion$getInstance().m35_1)) {
                var _iterator__ex2g4s = this.u52_1.d53_1.t();
                while (_iterator__ex2g4s.u()) {
                  var element = _iterator__ex2g4s.v();
                  if (element.y51_1.a1_1 === 0) {
                    this_0.n3u_1.z38_1.p2s(element.z51_1, ensureNotNull(element.a52_1));
                  } else {
                    throw IllegalStateException$IllegalStateException_init_$Create$('Request Body is not supported in the GET method.');
                  }
                }
              } else {
                var tmp0_1 = this.u52_1.d53_1;
                var destination = ArrayList$ArrayList_init_$Create$();
                var _iterator__ex2g4s_0 = tmp0_1.t();
                while (_iterator__ex2g4s_0.u()) {
                  var element_0 = _iterator__ex2g4s_0.v();
                  if (element_0.y51_1.equals(HttpParameter$Type$QUERY$getInstance())) {
                    destination.c1(element_0);
                  }
                }
                var queries = destination;
                var tmp0_2 = this.u52_1.d53_1;
                var destination_0 = ArrayList$ArrayList_init_$Create$();
                var _iterator__ex2g4s_1 = tmp0_2.t();
                while (_iterator__ex2g4s_1.u()) {
                  var element_1 = _iterator__ex2g4s_1.v();
                  if (element_1.y51_1.equals(HttpParameter$Type$PARAM$getInstance())) {
                    destination_0.c1(element_1);
                  }
                }
                var params = destination_0;
                var tmp0_3 = this.u52_1.d53_1;
                var destination_1 = ArrayList$ArrayList_init_$Create$();
                var _iterator__ex2g4s_2 = tmp0_3.t();
                while (_iterator__ex2g4s_2.u()) {
                  var element_2 = _iterator__ex2g4s_2.v();
                  if (element_2.y51_1.equals(HttpParameter$Type$FILE$getInstance())) {
                    destination_1.c1(element_2);
                  }
                }
                var files = destination_1;
                if (!queries.r()) {
                  var _iterator__ex2g4s_3 = queries.t();
                  while (_iterator__ex2g4s_3.u()) {
                    var element_3 = _iterator__ex2g4s_3.v();
                    this_0.n3u_1.z38_1.p2s(element_3.z51_1, ensureNotNull(element_3.a52_1));
                  }
                }
                var tmp_9;
                if (!params.r()) {
                  tmp_9 = true;
                } else {
                  tmp_9 = !files.r();
                }
                if (tmp_9) {
                  if (this.n52_1.g53_1) {
                    if (!files.r()) {
                      throw IllegalStateException$IllegalStateException_init_$Create$('ApplicationFormUrlEncoded cannot send files.');
                    }
                    contentType(this_0, ContentType$Application$getInstance().w2y_1);
                    Parameters$Companion$getInstance();
                    var this_1 = ParametersBuilder();
                    var _iterator__ex2g4s_4 = params.t();
                    while (_iterator__ex2g4s_4.u()) {
                      var element_4 = _iterator__ex2g4s_4.v();
                      this_1.p2s(element_4.z51_1, ensureNotNull(element_4.a52_1));
                    }
                    var body_0 = new FormDataContent(this_1.d31());
                    if (body_0 == null) {
                      this_0.q3u_1 = NullBody$instance;
                      var tmp_10 = getKClass(FormDataContent);
                      var tmp_11 = null instanceof FormDataContent;
                      var tmp_12;
                      try {
                        tmp_12 = createKType(getKClass(FormDataContent), arrayOf([]), false);
                      } catch ($p_1) {
                        var tmp_13;
                        if ($p_1 instanceof Error) {
                          var _unused_var__etf5q3_1 = $p_1;
                          tmp_13 = null;
                        } else {
                          throw $p_1;
                        }
                        tmp_12 = tmp_13;
                      }
                      this_0.i40(new TypeInfo(tmp_10, tmp_11, tmp_12));
                    } else {
                      if (body_0 instanceof OutgoingContent) {
                        this_0.q3u_1 = body_0;
                        this_0.i40(null);
                      } else {
                        this_0.q3u_1 = body_0;
                        var tmp_14 = getKClass(FormDataContent);
                        var tmp_15 = null instanceof FormDataContent;
                        var tmp_16;
                        try {
                          tmp_16 = createKType(getKClass(FormDataContent), arrayOf([]), false);
                        } catch ($p_2) {
                          var tmp_17;
                          if ($p_2 instanceof Error) {
                            var _unused_var__etf5q3_2 = $p_2;
                            tmp_17 = null;
                          } else {
                            throw $p_2;
                          }
                          tmp_16 = tmp_17;
                        }
                        this_0.i40(new TypeInfo(tmp_14, tmp_15, tmp_16));
                      }
                    }
                  } else {
                    contentType(this_0, ContentType$MultiPart$getInstance().z2z_1);
                    var this_2 = new FormBuilder();
                    var _iterator__ex2g4s_5 = params.t();
                    while (_iterator__ex2g4s_5.u()) {
                      var element_5 = _iterator__ex2g4s_5.v();
                      this_2.d4t(element_5.z51_1, ensureNotNull(element_5.a52_1));
                    }
                    var _iterator__ex2g4s_6 = files.t();
                    while (_iterator__ex2g4s_6.u()) {
                      var element_6 = _iterator__ex2g4s_6.v();
                      var tmp_18 = ensureNotNull(element_6.c52_1);
                      Headers$Companion$getInstance();
                      var this_3 = new HeadersBuilder();
                      append(this_3, 'Content-Type', element_6.e52());
                      this_3.p2s('Content-Disposition', 'filename=' + element_6.b52_1);
                      this_2.e4t(element_6.z51_1, tmp_18, this_3.d31());
                    }
                    var this_4 = this_2.f4t();
                    var body_1 = new MultiPartFormDataContent(formData(copyToArray(this_4).slice()));
                    if (body_1 == null) {
                      this_0.q3u_1 = NullBody$instance;
                      var tmp_19 = getKClass(MultiPartFormDataContent);
                      var tmp_20 = null instanceof MultiPartFormDataContent;
                      var tmp_21;
                      try {
                        tmp_21 = createKType(getKClass(MultiPartFormDataContent), arrayOf([]), false);
                      } catch ($p_3) {
                        var tmp_22;
                        if ($p_3 instanceof Error) {
                          var _unused_var__etf5q3_3 = $p_3;
                          tmp_22 = null;
                        } else {
                          throw $p_3;
                        }
                        tmp_21 = tmp_22;
                      }
                      this_0.i40(new TypeInfo(tmp_19, tmp_20, tmp_21));
                    } else {
                      if (body_1 instanceof OutgoingContent) {
                        this_0.q3u_1 = body_1;
                        this_0.i40(null);
                      } else {
                        this_0.q3u_1 = body_1;
                        var tmp_23 = getKClass(MultiPartFormDataContent);
                        var tmp_24 = null instanceof MultiPartFormDataContent;
                        var tmp_25;
                        try {
                          tmp_25 = createKType(getKClass(MultiPartFormDataContent), arrayOf([]), false);
                        } catch ($p_4) {
                          var tmp_26;
                          if ($p_4 instanceof Error) {
                            var _unused_var__etf5q3_4 = $p_4;
                            tmp_26 = null;
                          } else {
                            throw $p_4;
                          }
                          tmp_25 = tmp_26;
                        }
                        this_0.i40(new TypeInfo(tmp_23, tmp_24, tmp_25));
                      }
                    }
                  }
                }
              }
            }

            this.m8_1 = 4;
            suspendResult = (new HttpStatement(this_0, client)).m4v(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 4:
            var ARGUMENT = suspendResult;
            this.m8_1 = 5;
            suspendResult = this.t52_1.n53(ARGUMENT, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 5:
            this.s52_1 = suspendResult;
            this.n8_1 = 9;
            this.m8_1 = 6;
            continue $sm;
          case 6:
            var tmp_27 = this.s52_1;
            this.n8_1 = 9;
            closeFinally(this.r52_1, this.q52_1);
            this.p52_1 = tmp_27;
            this.m8_1 = 11;
            continue $sm;
          case 7:
            this.n8_1 = 8;
            if (this.p8_1 instanceof Error) {
              var e = this.p8_1;
              this.q52_1 = e;
              throw e;
            } else {
              throw this.p8_1;
            }

          case 8:
            this.n8_1 = 9;
            var t = this.p8_1;
            closeFinally(this.r52_1, this.q52_1);
            throw t;
          case 9:
            throw this.p8_1;
          case 10:
            this.n8_1 = 9;
            closeFinally(this.r52_1, this.q52_1);
            if (false) {
              this.m8_1 = 1;
              continue $sm;
            }

            this.m8_1 = 11;
            continue $sm;
          case 11:
            return this.p52_1;
        }
      } catch ($p_5) {
        var e_0 = $p_5;
        if (this.n8_1 === 9) {
          throw e_0;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e_0;
        }
      }
     while (true);
  };
  function HttpRequest() {
    this.w52_1 = 'https';
    this.x52_1 = null;
    this.y52_1 = null;
    this.z52_1 = null;
    this.a53_1 = null;
    this.b53_1 = null;
    this.c53_1 = 'kHttpClient/1.0';
    // Inline function 'kotlin.collections.mutableListOf' call
    this.d53_1 = ArrayList$ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.mutableMapOf' call
    this.e53_1 = LinkedHashMap$LinkedHashMap_init_$Create$();
    this.f53_1 = false;
    this.g53_1 = false;
    this.h53_1 = true;
    this.i53_1 = false;
    this.j53_1 = null;
    this.k53_1 = null;
    this.l53_1 = null;
  }
  protoOf(HttpRequest).o53 = function (url) {
    // Inline function 'kotlin.also' call
    this.a53_1 = url;
    return this;
  };
  protoOf(HttpRequest).p53 = function (accept) {
    // Inline function 'kotlin.also' call
    this.b53_1 = accept;
    return this;
  };
  protoOf(HttpRequest).q53 = function (key, value) {
    // Inline function 'kotlin.also' call
    // Inline function 'kotlin.collections.set' call
    this.e53_1.v2(key, value);
    return this;
  };
  protoOf(HttpRequest).r53 = function (key, value) {
    // Inline function 'kotlin.also' call
    this.d53_1.c1(HttpParameter$Companion$instance.u51(key, toString(value)));
    return this;
  };
  protoOf(HttpRequest).s53 = function (key, value) {
    // Inline function 'kotlin.also' call
    this.d53_1.c1(HttpParameter$Companion$instance.v51(key, toString(value)));
    return this;
  };
  protoOf(HttpRequest).w51 = function (key, fileName, fileBody) {
    // Inline function 'kotlin.also' call
    this.d53_1.c1(HttpParameter$Companion$instance.w51(key, fileName, fileBody));
    return this;
  };
  protoOf(HttpRequest).x51 = function (json) {
    // Inline function 'kotlin.also' call
    this.d53_1.c1(HttpParameter$Companion$instance.x51(json));
    return this;
  };
  protoOf(HttpRequest).t53 = function ($completion) {
    return HttpRequest$proceed(this, HttpMethod$Companion$getInstance().m35_1, $completion);
  };
  protoOf(HttpRequest).u53 = function ($completion) {
    return HttpRequest$proceed(this, HttpMethod$Companion$getInstance().n35_1, $completion);
  };
  protoOf(HttpRequest).v53 = function ($completion) {
    return HttpRequest$proceed(this, HttpMethod$Companion$getInstance().o35_1, $completion);
  };
  protoOf(HttpRequest).w53 = function ($completion) {
    return HttpRequest$proceed(this, HttpMethod$Companion$getInstance().q35_1, $completion);
  };
  protoOf(HttpRequest).x53 = function ($completion) {
    return HttpRequest$proceed(this, HttpMethod$Companion$getInstance().p35_1, $completion);
  };
  var HttpResponse$Companion$instance;
  function HttpResponse$Companion$getInstance() {
    HttpResponse$static_init();
    return HttpResponse$Companion$instance;
  }
  function HttpResponse$Companion$HttpResponse$Companion$mapper$lambda($this$Json) {
    $this$Json.z19_1 = true;
    return Unit$instance;
  }
  function HttpResponse$Companion$$fromCOROUTINE$(_this__u8e3s4, response, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.g54_1 = _this__u8e3s4;
    this.h54_1 = response;
  }
  protoOf(HttpResponse$Companion$$fromCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 2;
            this.j54_1 = this.h54_1.i3w().k38_1;
            this.i54_1 = toMap(this.h54_1.l35());
            var this_0 = this.h54_1;
            this.m8_1 = 1;
            var tmp_0 = this_0.g3w();
            var tmp_1 = PrimitiveClasses$getInstance().xb();
            var tmp_2 = !(null == null) && isByteArray(null);
            var tmp_3;
            try {
              tmp_3 = createKType(PrimitiveClasses$getInstance().xb(), arrayOf([]), false);
            } catch ($p) {
              var tmp_4;
              if ($p instanceof Error) {
                var _unused_var__etf5q3 = $p;
                tmp_4 = null;
              } else {
                throw $p;
              }
              tmp_3 = tmp_4;
            }

            suspendResult = tmp_0.f3w(new TypeInfo(tmp_1, tmp_2, tmp_3), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var tmp_5 = ensureNotNull(suspendResult);
            var ARGUMENT = isByteArray(tmp_5) ? tmp_5 : THROW_CCE();
            return new HttpResponse(this.j54_1, this.i54_1, ARGUMENT);
          case 2:
            throw this.p8_1;
        }
      } catch ($p_0) {
        var e = $p_0;
        if (this.n8_1 === 2) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  var HttpResponse$static_init_state;
  function HttpResponse$static_init() {
    var state = HttpResponse$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(HttpResponse);
    }
    HttpResponse$static_init_state = 0;
    try {
      if (HttpResponse$Companion$instance == null)
        new HttpResponse$Companion();
    } catch ($p) {
      var reason = $p;
      HttpResponse$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function HttpResponse$Companion() {
    HttpResponse$Companion$instance = this;
    this.m53_1 = Json(VOID, HttpResponse$Companion$HttpResponse$Companion$mapper$lambda);
  }
  protoOf(HttpResponse$Companion).n53 = function (response, $completion) {
    return (new HttpResponse$Companion$$fromCOROUTINE$(this, response, $completion)).u8();
  };
  function HttpResponse$HttpResponse$stringBody$delegate$lambda(this$0) {
    return function () {
      return decodeToString(this$0.m54_1);
    };
  }
  function HttpResponse$HttpResponse$_get_stringBody_$ref_abnomf() {
    return constructCallableReference(function (p0) {
      return p0.o54();
    }, 1, 0, 30);
  }
  function HttpResponse(status, headers, body) {
    HttpResponse$Companion$getInstance();
    HttpResponse$static_init();
    this.k54_1 = status;
    this.l54_1 = headers;
    this.m54_1 = body;
    this.n54_1 = lazy(HttpResponse$HttpResponse$stringBody$delegate$lambda(this));
  }
  protoOf(HttpResponse).o54 = function () {
    var tmp0 = this.n54_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('stringBody', 1, tmp, HttpResponse$HttpResponse$_get_stringBody_$ref_abnomf(), null);
    return tmp0.n1();
  };
  function applySystemProxy(_this__u8e3s4) {
    var proxyUrl = proxyUrlFromEnv();
    // Inline function 'kotlin.text.isNullOrBlank' call
    if (!(proxyUrl == null || isBlank(proxyUrl))) {
      _this__u8e3s4.u3v(applySystemProxy$lambda(proxyUrl));
    }
  }
  function applySystemProxy$lambda($proxyUrl) {
    return function ($this$engine) {
      $this$engine.z40_1 = ProxyBuilder$instance.t51(Url($proxyUrl));
      return Unit$instance;
    };
  }
  function applySkipSSLValidation(_this__u8e3s4) {
    throw IllegalStateException$IllegalStateException_init_$Create$('Skip SSL Validation is not supported on JS target.');
  }
  function proxyUrlFromEnv() {
    return null;
  }
  function WebsocketRequest$start($this, $completion) {
    return (new WebsocketRequest$$startCOROUTINE$($this, $completion)).u8();
  }
  function WebsocketRequest$buildUrl($this) {
    var tmp0_safe_receiver = $this.c55_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return tmp0_safe_receiver;
    }
    var s = $this.y54_1 === 'ws' || $this.y54_1 === 'wss' ? $this.y54_1 : 'wss';
    var tmp0 = $this.z54_1;
    var tmp$ret$2;
    $l$block: {
      // Inline function 'kotlin.checkNotNull' call
      if (tmp0 == null) {
        var message = 'host must be set';
        throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
      } else {
        tmp$ret$2 = tmp0;
        break $l$block;
      }
    }
    var h = tmp$ret$2;
    var tmp1_safe_receiver = $this.b55_1;
    var tmp;
    if (tmp1_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = ':' + tmp1_safe_receiver;
    }
    var tmp2_elvis_lhs = tmp;
    var p = tmp2_elvis_lhs == null ? '' : tmp2_elvis_lhs;
    var tmp3_safe_receiver = $this.a55_1;
    var tmp_0;
    if (tmp3_safe_receiver == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp_0 = startsWith(tmp3_safe_receiver, '/') ? tmp3_safe_receiver : '/' + tmp3_safe_receiver;
    }
    var tmp4_elvis_lhs = tmp_0;
    var pathPart = tmp4_elvis_lhs == null ? '' : tmp4_elvis_lhs;
    return s + '://' + h + p + pathPart;
  }
  function WebsocketRequest$WebsocketRequest$textListener$slambda(resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(WebsocketRequest$WebsocketRequest$textListener$slambda).y55 = function (it, $completion) {
    return this.z55(it, $completion).u8();
  };
  protoOf(WebsocketRequest$WebsocketRequest$textListener$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.y55(typeof tmp === 'string' ? tmp : THROW_CCE(), $completion);
  };
  protoOf(WebsocketRequest$WebsocketRequest$textListener$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        if (tmp === 0) {
          this.n8_1 = 1;
          return Unit$instance;
        } else if (tmp === 1) {
          throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        throw e;
      }
     while (true);
  };
  protoOf(WebsocketRequest$WebsocketRequest$textListener$slambda).z55 = function (it, completion) {
    var i = new WebsocketRequest$WebsocketRequest$textListener$slambda(completion);
    i.x55_1 = it;
    return i;
  };
  function WebsocketRequest$WebsocketRequest$textListener$slambda_0(resultContinuation) {
    var i = new WebsocketRequest$WebsocketRequest$textListener$slambda(resultContinuation);
    return constructCallableReference(function (it, $completion) {
      return i.y55(it, $completion);
    }, 1);
  }
  function WebsocketRequest$WebsocketRequest$bytesListener$slambda(resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(WebsocketRequest$WebsocketRequest$bytesListener$slambda).j56 = function (it, $completion) {
    return this.k56(it, $completion).u8();
  };
  protoOf(WebsocketRequest$WebsocketRequest$bytesListener$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.j56(isByteArray(tmp) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(WebsocketRequest$WebsocketRequest$bytesListener$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        if (tmp === 0) {
          this.n8_1 = 1;
          return Unit$instance;
        } else if (tmp === 1) {
          throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        throw e;
      }
     while (true);
  };
  protoOf(WebsocketRequest$WebsocketRequest$bytesListener$slambda).k56 = function (it, completion) {
    var i = new WebsocketRequest$WebsocketRequest$bytesListener$slambda(completion);
    i.i56_1 = it;
    return i;
  };
  function WebsocketRequest$WebsocketRequest$bytesListener$slambda_0(resultContinuation) {
    var i = new WebsocketRequest$WebsocketRequest$bytesListener$slambda(resultContinuation);
    return constructCallableReference(function (it, $completion) {
      return i.j56(it, $completion);
    }, 1);
  }
  function WebsocketRequest$WebsocketRequest$onOpenListener$lambda(it) {
    return Unit$instance;
  }
  function WebsocketRequest$WebsocketRequest$onCloseListener$lambda(it) {
    return Unit$instance;
  }
  function WebsocketRequest$WebsocketRequest$onErrorListener$lambda(it) {
    return Unit$instance;
  }
  function WebsocketRequest$WebsocketRequest$start$lambda($opened, this$0) {
    return function (it) {
      $opened.r1y(Unit$instance);
      var tmp;
      try {
        this$0.i55_1(this$0);
        tmp = Unit$instance;
      } catch ($p) {
        var tmp_0;
        if ($p instanceof Error) {
          var e = $p;
          this$0.k55_1(RuntimeException$RuntimeException_init_$Create$('onOpenListener failed', e));
          tmp_0 = Unit$instance;
        } else {
          throw $p;
        }
        tmp = tmp_0;
      }
      return tmp;
    };
  }
  function WebsocketRequest$WebsocketRequest$start$lambda_0(this$0, $opened) {
    return function (it) {
      this$0.l55_1 = null;
      if (!$opened.m1s()) {
        $opened.s1y(RuntimeException$RuntimeException_init_$Create$_0('WebSocket closed before open'));
      }
      if (!this$0.n55_1) {
        this$0.n55_1 = true;
        this$0.j55_1(this$0);
      }
      return this$0.m55_1.r1y(Unit$instance);
    };
  }
  function WebsocketRequest$WebsocketRequest$start$lambda_1(this$0, $opened) {
    return function (_unused_var__etf5q3) {
      var ex = RuntimeException$RuntimeException_init_$Create$_0('WebSocket error');
      this$0.k55_1(ex);
      if (!$opened.m1s()) {
        $opened.s1y(ex);
      }
      return Unit$instance;
    };
  }
  function WebsocketRequest$WebsocketRequest$start$lambda$slambda(this$0, $data, resultContinuation) {
    this.t56_1 = this$0;
    this.u56_1 = $data;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(WebsocketRequest$WebsocketRequest$start$lambda$slambda).y2n = function ($this$launch, $completion) {
    return this.z2n($this$launch, $completion).u8();
  };
  protoOf(WebsocketRequest$WebsocketRequest$start$lambda$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.y2n(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(WebsocketRequest$WebsocketRequest$start$lambda$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 2;
            this.m8_1 = 1;
            suspendResult = this.t56_1.g55_1(this.u56_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return Unit$instance;
          case 2:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 2) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  protoOf(WebsocketRequest$WebsocketRequest$start$lambda$slambda).z2n = function ($this$launch, completion) {
    var i = new WebsocketRequest$WebsocketRequest$start$lambda$slambda(this.t56_1, this.u56_1, completion);
    i.v56_1 = $this$launch;
    return i;
  };
  function WebsocketRequest$WebsocketRequest$start$lambda$slambda_0(this$0, $data, resultContinuation) {
    var i = new WebsocketRequest$WebsocketRequest$start$lambda$slambda(this$0, $data, resultContinuation);
    return constructCallableReference(function ($this$launch, $completion) {
      return i.y2n($this$launch, $completion);
    }, 1);
  }
  function WebsocketRequest$WebsocketRequest$start$lambda$slambda_1(this$0, $bytes, resultContinuation) {
    this.e57_1 = this$0;
    this.f57_1 = $bytes;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(WebsocketRequest$WebsocketRequest$start$lambda$slambda_1).y2n = function ($this$launch, $completion) {
    return this.z2n($this$launch, $completion).u8();
  };
  protoOf(WebsocketRequest$WebsocketRequest$start$lambda$slambda_1).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.y2n(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(WebsocketRequest$WebsocketRequest$start$lambda$slambda_1).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 2;
            this.m8_1 = 1;
            suspendResult = this.e57_1.h55_1(this.f57_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return Unit$instance;
          case 2:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 2) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  protoOf(WebsocketRequest$WebsocketRequest$start$lambda$slambda_1).z2n = function ($this$launch, completion) {
    var i = new WebsocketRequest$WebsocketRequest$start$lambda$slambda_1(this.e57_1, this.f57_1, completion);
    i.g57_1 = $this$launch;
    return i;
  };
  function WebsocketRequest$WebsocketRequest$start$lambda$slambda_2(this$0, $bytes, resultContinuation) {
    var i = new WebsocketRequest$WebsocketRequest$start$lambda$slambda_1(this$0, $bytes, resultContinuation);
    return constructCallableReference(function ($this$launch, $completion) {
      return i.y2n($this$launch, $completion);
    }, 1);
  }
  function WebsocketRequest$WebsocketRequest$start$lambda_2(this$0) {
    return function (event) {
      var data = event.data;
      if (!(data == null) && typeof data === 'string') {
        launch(this$0.o55_1, VOID, VOID, WebsocketRequest$WebsocketRequest$start$lambda$slambda_0(this$0, data, null));
      } else {
        if (data instanceof ArrayBuffer) {
          // Inline function 'kotlin.js.unsafeCast' call
          // Inline function 'kotlin.js.asDynamic' call
          var bytes = new Int8Array(data);
          launch(this$0.o55_1, VOID, VOID, WebsocketRequest$WebsocketRequest$start$lambda$slambda_2(this$0, bytes, null));
        }
      }
      return Unit$instance;
    };
  }
  function WebsocketRequest$WebsocketRequest$start$lambda_3(this$0) {
    return function (it) {
      var tmp0_safe_receiver = this$0.l55_1;
      if (tmp0_safe_receiver == null)
        null;
      else {
        tmp0_safe_receiver.close();
      }
      cancel(this$0.o55_1);
      return Unit$instance;
    };
  }
  function WebsocketRequest$$startCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.x54_1 = _this__u8e3s4;
  }
  protoOf(WebsocketRequest$$startCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 3;
            var wsUrl = WebsocketRequest$buildUrl(this.x54_1);
            var opened = CompletableDeferred();
            this.x54_1.m55_1 = CompletableDeferred();
            this.x54_1.n55_1 = false;
            var socket = new WebSocket(wsUrl);
            socket.binaryType = 'arraybuffer';
            this.x54_1.l55_1 = socket;
            socket.onopen = WebsocketRequest$WebsocketRequest$start$lambda(opened, this.x54_1);
            socket.onclose = WebsocketRequest$WebsocketRequest$start$lambda_0(this.x54_1, opened);
            socket.onerror = WebsocketRequest$WebsocketRequest$start$lambda_1(this.x54_1, opened);
            socket.onmessage = WebsocketRequest$WebsocketRequest$start$lambda_2(this.x54_1);
            var tmp0_safe_receiver = this.s8().z8(Job$Key$instance);
            if (tmp0_safe_receiver == null)
              null;
            else {
              tmp0_safe_receiver.t1s(WebsocketRequest$WebsocketRequest$start$lambda_3(this.x54_1));
            }

            this.m8_1 = 1;
            suspendResult = opened.v1u(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            this.m8_1 = 2;
            suspendResult = this.x54_1.m55_1.v1u(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            return this.x54_1;
          case 3:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 3) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  function WebsocketRequest() {
    this.y54_1 = 'ws';
    this.z54_1 = null;
    this.a55_1 = null;
    this.b55_1 = null;
    this.c55_1 = null;
    this.d55_1 = null;
    this.e55_1 = 'kHttpClient/1.0';
    // Inline function 'kotlin.collections.mutableMapOf' call
    this.f55_1 = LinkedHashMap$LinkedHashMap_init_$Create$();
    this.g55_1 = WebsocketRequest$WebsocketRequest$textListener$slambda_0(null);
    this.h55_1 = WebsocketRequest$WebsocketRequest$bytesListener$slambda_0(null);
    this.i55_1 = WebsocketRequest$WebsocketRequest$onOpenListener$lambda;
    this.j55_1 = WebsocketRequest$WebsocketRequest$onCloseListener$lambda;
    this.k55_1 = WebsocketRequest$WebsocketRequest$onErrorListener$lambda;
    this.l55_1 = null;
    this.m55_1 = CompletableDeferred();
    this.n55_1 = false;
    this.o55_1 = CoroutineScope_0(Dispatchers$getInstance().q22_1.yf(SupervisorJob()));
  }
  protoOf(WebsocketRequest).h57 = function (url) {
    // Inline function 'kotlin.also' call
    this.c55_1 = url;
    return this;
  };
  protoOf(WebsocketRequest).i57 = function ($completion) {
    return WebsocketRequest$start(this, $completion);
  };
  protoOf(WebsocketRequest).x3 = function () {
    if (!this.n55_1) {
      this.n55_1 = true;
      this.j55_1(this);
    }
    var tmp0_safe_receiver = this.l55_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.close();
    }
    this.l55_1 = null;
    this.m55_1.r1y(Unit$instance);
    cancel(this.o55_1);
  };
  protoOf(WebsocketRequest).j57 = function (text, $completion) {
    var tmp0_elvis_lhs = this.l55_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw IllegalStateException$IllegalStateException_init_$Create$('WebSocket is not connected');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var socket = tmp;
    socket.send(text);
    return Unit$instance;
  };
  //region block: init
  HttpParameter$Type$static_init_state = 1;
  HttpParameter$Companion$instance = new HttpParameter$Companion();
  HttpResponse$static_init_state = 1;
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = WebsocketRequest;
  _.$_$.b = HttpRequest;
  //endregion
  return _;
}));

//# sourceMappingURL=khttpclient.js.map
