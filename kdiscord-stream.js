(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js', './kotlinx-serialization-kotlinx-serialization-core.js', './kotlinx-serialization-kotlinx-serialization-json.js', './kdiscord-core.js', './khttpclient.js', './kotlinx-coroutines-core.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'), require('./kotlinx-serialization-kotlinx-serialization-core.js'), require('./kotlinx-serialization-kotlinx-serialization-json.js'), require('./kdiscord-core.js'), require('./khttpclient.js'), require('./kotlinx-coroutines-core.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'kdiscord-stream'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'kdiscord-stream'.");
    }
    if (typeof globalThis['kotlinx-serialization-kotlinx-serialization-core'] === 'undefined') {
      throw new Error("Error loading module 'kdiscord-stream'. Its dependency 'kotlinx-serialization-kotlinx-serialization-core' was not found. Please, check whether 'kotlinx-serialization-kotlinx-serialization-core' is loaded prior to 'kdiscord-stream'.");
    }
    if (typeof globalThis['kotlinx-serialization-kotlinx-serialization-json'] === 'undefined') {
      throw new Error("Error loading module 'kdiscord-stream'. Its dependency 'kotlinx-serialization-kotlinx-serialization-json' was not found. Please, check whether 'kotlinx-serialization-kotlinx-serialization-json' is loaded prior to 'kdiscord-stream'.");
    }
    if (typeof globalThis['kdiscord-core'] === 'undefined') {
      throw new Error("Error loading module 'kdiscord-stream'. Its dependency 'kdiscord-core' was not found. Please, check whether 'kdiscord-core' is loaded prior to 'kdiscord-stream'.");
    }
    if (typeof khttpclient === 'undefined') {
      throw new Error("Error loading module 'kdiscord-stream'. Its dependency 'khttpclient' was not found. Please, check whether 'khttpclient' is loaded prior to 'kdiscord-stream'.");
    }
    if (typeof globalThis['kotlinx-coroutines-core'] === 'undefined') {
      throw new Error("Error loading module 'kdiscord-stream'. Its dependency 'kotlinx-coroutines-core' was not found. Please, check whether 'kotlinx-coroutines-core' is loaded prior to 'kdiscord-stream'.");
    }
    globalThis['kdiscord-stream'] = factory(typeof globalThis['kdiscord-stream'] === 'undefined' ? {} : globalThis['kdiscord-stream'], globalThis['kotlin-kotlin-stdlib'], globalThis['kotlinx-serialization-kotlinx-serialization-core'], globalThis['kotlinx-serialization-kotlinx-serialization-json'], globalThis['kdiscord-core'], khttpclient, globalThis['kotlinx-coroutines-core']);
  }
}(function (_, kotlin_kotlin, kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core, kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json, kotlin_work_socialhub_kdiscord_core, kotlin_work_socialhub_khttpclient, kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core) {
  'use strict';
  //region block: imports
  var protoOf = kotlin_kotlin.$_$.bc;
  var initMetadataForCompanion = kotlin_kotlin.$_$.db;
  var PluginGeneratedSerialDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.y1;
  var Unit$instance = kotlin_kotlin.$_$.d3;
  var JsonElementSerializer$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json.$_$.a;
  var IntSerializer$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.k;
  var StringSerializer$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.m;
  var ensureNotNull = kotlin_kotlin.$_$.vg;
  var THROW_CCE = kotlin_kotlin.$_$.eg;
  var UnknownFieldException$UnknownFieldException_init_$Create$ = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.r;
  var get_nullable = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.u;
  var typeParametersSerializers = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.t1;
  var GeneratedSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.u1;
  var initMetadataForObject = kotlin_kotlin.$_$.ib;
  var VOID = kotlin_kotlin.$_$.c;
  var throwMissingFieldException = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.e2;
  var objectCreate = kotlin_kotlin.$_$.ac;
  var initMetadataForClass = kotlin_kotlin.$_$.cb;
  var SerializableWith = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.m2;
  var LongSerializer$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.l;
  var equals = kotlin_kotlin.$_$.va;
  var BooleanSerializer$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.i;
  var PrimitiveClasses$getInstance = kotlin_kotlin.$_$.s2;
  var ReferenceArraySerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.z1;
  var staticInitializationFailureWithClassName = kotlin_kotlin.$_$.cc;
  var staticInitializationFailure = kotlin_kotlin.$_$.m9;
  var LazyThreadSafetyMode$PUBLICATION$getInstance = kotlin_kotlin.$_$.g2;
  var lazy = kotlin_kotlin.$_$.ah;
  var contentDeepEquals = kotlin_kotlin.$_$.c6;
  var User$$serializer$getInstance = kotlin_work_socialhub_kdiscord_core.$_$.a;
  var initMetadataForInterface = kotlin_kotlin.$_$.gb;
  var defineProp = kotlin_kotlin.$_$.ua;
  var Char$__init__impl__fq95zl = kotlin_kotlin.$_$.h;
  var charArrayOf = kotlin_kotlin.$_$.ma;
  var trimEnd = kotlin_kotlin.$_$.gf;
  var WebsocketRequest = kotlin_work_socialhub_khttpclient.$_$.a;
  var launch = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.u1;
  var InternalUtility$getInstance = kotlin_work_socialhub_kdiscord_core.$_$.b;
  var getKClass = kotlin_kotlin.$_$.vc;
  var arrayOf = kotlin_kotlin.$_$.rg;
  var createKType = kotlin_kotlin.$_$.tc;
  var serializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.r2;
  var KSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.k2;
  var isInterface = kotlin_kotlin.$_$.rb;
  var Exception = kotlin_kotlin.$_$.xf;
  var CoroutineImpl = kotlin_kotlin.$_$.j9;
  var CoroutineScope = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.j1;
  var get_COROUTINE_SUSPENDED = kotlin_kotlin.$_$.r8;
  var initMetadataForLambda = kotlin_kotlin.$_$.hb;
  var constructCallableReference = kotlin_kotlin.$_$.ta;
  var Random$Default$getInstance = kotlin_kotlin.$_$.r2;
  var toNumber = kotlin_kotlin.$_$.ga;
  var numberToLong = kotlin_kotlin.$_$.ba;
  var delay = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.l;
  var get_isActive = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.s1;
  var fromInt = kotlin_kotlin.$_$.w9;
  var multiply = kotlin_kotlin.$_$.z9;
  var await_0 = kotlin_kotlin.$_$.e3;
  var initMetadataForCoroutine = kotlin_kotlin.$_$.eb;
  var GatewayResource$getGateway$virtualSuspendBridge = kotlin_work_socialhub_kdiscord_core.$_$.d;
  var IllegalStateException$IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.r4;
  var JsonPrimitive = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json.$_$.j;
  var toBoolean = kotlin_kotlin.$_$.re;
  var JsonPrimitive_0 = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json.$_$.i;
  var JsonNull$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json.$_$.c;
  var JsonObjectBuilder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json.$_$.g;
  var DiscordFactory$instance = kotlin_work_socialhub_kdiscord_core.$_$.c;
  var ArrayList$ArrayList_init_$Create$ = kotlin_kotlin.$_$.i3;
  var Dispatchers$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.h;
  var SupervisorJob = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.m1;
  var CoroutineScope_0 = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.i1;
  var Channel = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.s;
  var promisify = kotlin_kotlin.$_$.v8;
  var cancel = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.o1;
  var Message = kotlin_work_socialhub_kdiscord_core.$_$.f;
  var Guild = kotlin_work_socialhub_kdiscord_core.$_$.e;
  var toString = kotlin_kotlin.$_$.fc;
  //endregion
  //region block: pre-declaration
  initMetadataForCompanion(GatewayPayload$Companion);
  initMetadataForObject(GatewayPayload$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(GatewayPayload, 'GatewayPayload', GatewayPayload, VOID, VOID, VOID, VOID, {0: GatewayPayload$$serializer$getInstance});
  initMetadataForCompanion(HelloData$Companion);
  initMetadataForObject(HelloData$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(HelloData, 'HelloData', HelloData, VOID, VOID, VOID, VOID, {0: HelloData$$serializer$getInstance});
  initMetadataForCompanion(IdentifyPayload$Companion);
  initMetadataForObject(IdentifyPayload$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(IdentifyPayload, 'IdentifyPayload', VOID, VOID, VOID, VOID, VOID, {0: IdentifyPayload$$serializer$getInstance});
  initMetadataForCompanion(IdentifyProperties$Companion);
  initMetadataForObject(IdentifyProperties$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(IdentifyProperties, 'IdentifyProperties', IdentifyProperties, VOID, VOID, VOID, VOID, {0: IdentifyProperties$$serializer$getInstance});
  initMetadataForCompanion(PresenceData$Companion);
  initMetadataForObject(PresenceData$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(PresenceData, 'PresenceData', PresenceData, VOID, VOID, VOID, VOID, {0: PresenceData$$serializer$getInstance});
  initMetadataForCompanion(ReadyData$Companion);
  initMetadataForObject(ReadyData$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(ReadyData, 'ReadyData', ReadyData, VOID, VOID, VOID, VOID, {0: ReadyData$$serializer$getInstance});
  initMetadataForCompanion(ResumePayload$Companion);
  initMetadataForObject(ResumePayload$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(ResumePayload, 'ResumePayload', VOID, VOID, VOID, VOID, VOID, {0: ResumePayload$$serializer$getInstance});
  initMetadataForClass(ReadyEvent, 'ReadyEvent');
  initMetadataForClass(MessageCreateEvent, 'MessageCreateEvent');
  initMetadataForClass(MessageUpdateEvent, 'MessageUpdateEvent');
  initMetadataForClass(MessageDeleteGatewayEvent, 'MessageDeleteGatewayEvent');
  initMetadataForClass(GuildCreateEvent, 'GuildCreateEvent');
  initMetadataForClass(PresenceUpdateGatewayEvent, 'PresenceUpdateGatewayEvent');
  initMetadataForClass(UnknownEvent, 'UnknownEvent');
  initMetadataForCompanion(MessageDeleteEvent$Companion);
  initMetadataForObject(MessageDeleteEvent$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(MessageDeleteEvent, 'MessageDeleteEvent', MessageDeleteEvent, VOID, VOID, VOID, VOID, {0: MessageDeleteEvent$$serializer$getInstance});
  initMetadataForCompanion(PresenceUpdateEvent$Companion);
  initMetadataForObject(PresenceUpdateEvent$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(PresenceUpdateEvent, 'PresenceUpdateEvent', PresenceUpdateEvent, VOID, VOID, VOID, VOID, {0: PresenceUpdateEvent$$serializer$getInstance});
  initMetadataForInterface(DiscordStream, 'DiscordStream', VOID, VOID, VOID, [0, 1]);
  initMetadataForObject(DiscordStreamFactory, 'DiscordStreamFactory');
  function onReady(data) {
  }
  function onMessageCreate(message) {
  }
  function onMessageUpdate(message) {
  }
  function onMessageDelete(event) {
  }
  function onGuildCreate(guild) {
  }
  function onPresenceUpdate(event) {
  }
  function onUnknownEvent(type, raw) {
  }
  function onOpen() {
  }
  function onClose() {
  }
  function onError(error) {
  }
  initMetadataForInterface(DiscordStreamListener, 'DiscordStreamListener');
  initMetadataForCompanion(GatewayClient$Companion);
  initMetadataForLambda(GatewayClient$GatewayClient$start$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(GatewayClient$GatewayClient$openWebSocket$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(GatewayClient$GatewayClient$openWebSocket$slambda_1, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(GatewayClient$GatewayClient$startHeartbeat$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(GatewayClient$GatewayClient$scheduleReconnect$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForCoroutine(GatewayClient$$start$suspendBridgeCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(GatewayClient$$connectCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(GatewayClient$$fetchGatewayUrlCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(GatewayClient$$handleFrameCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(GatewayClient$$sendHeartbeatCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(GatewayClient$$sendIdentifyCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(GatewayClient$$sendResumeCOROUTINE$, CoroutineImpl);
  initMetadataForClass(GatewayClient, 'GatewayClient', VOID, VOID, [DiscordStream], [0, 1]);
  initMetadataForObject(GatewayEventSerializer, 'GatewayEventSerializer');
  //endregion
  var GatewayPayload$Companion$instance;
  var GatewayPayload$$serializer$instance;
  function GatewayPayload$$serializer$getInstance() {
    if (GatewayPayload$$serializer$instance == null)
      new GatewayPayload$$serializer();
    return GatewayPayload$$serializer$instance;
  }
  function GatewayPayload$Companion() {
  }
  function GatewayPayload$$serializer() {
    GatewayPayload$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.gateway.GatewayPayload', this, 4);
    tmp0_serialDesc.oy('op', true);
    tmp0_serialDesc.oy('d', true);
    tmp0_serialDesc.oy('s', true);
    tmp0_serialDesc.oy('t', true);
    this.p6s_1 = tmp0_serialDesc;
  }
  protoOf(GatewayPayload$$serializer).q6s = function (encoder, value) {
    var tmp0_desc = this.p6s_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.r6s_1 === 0)) {
      tmp1_output.ps(tmp0_desc, 0, value.r6s_1);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.s6s_1 == null)) {
      tmp1_output.ys(tmp0_desc, 1, JsonElementSerializer$getInstance(), value.s6s_1);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.t6s_1 == null)) {
      tmp1_output.ys(tmp0_desc, 2, IntSerializer$getInstance(), value.t6s_1);
    }
    if (tmp1_output.ct(tmp0_desc, 3) ? true : !(value.u6s_1 == null)) {
      tmp1_output.ys(tmp0_desc, 3, StringSerializer$getInstance(), value.u6s_1);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(GatewayPayload$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.q6s(encoder, tmp instanceof GatewayPayload ? tmp : THROW_CCE());
  };
  protoOf(GatewayPayload$$serializer).fo = function (decoder) {
    var tmp0_desc = this.p6s_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = 0;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_input = decoder.fr(tmp0_desc);
    if (tmp8_input.vr()) {
      tmp4_local0 = tmp8_input.kr(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp8_input.tr(tmp0_desc, 1, JsonElementSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp8_input.tr(tmp0_desc, 2, IntSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp8_input.tr(tmp0_desc, 3, StringSerializer$getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp8_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp8_input.kr(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp8_input.tr(tmp0_desc, 1, JsonElementSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp8_input.tr(tmp0_desc, 2, IntSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp8_input.tr(tmp0_desc, 3, StringSerializer$getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp8_input.gr(tmp0_desc);
    return GatewayPayload$GatewayPayload_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, null);
  };
  protoOf(GatewayPayload$$serializer).do = function () {
    return this.p6s_1;
  };
  protoOf(GatewayPayload$$serializer).dz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [IntSerializer$getInstance(), get_nullable(JsonElementSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(StringSerializer$getInstance())];
  };
  function GatewayPayload$GatewayPayload_init_$Init$(seen0, op, d, s, t, serializationConstructorMarker, $this) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, GatewayPayload$$serializer$getInstance().p6s_1);
    }
    if (0 === (seen0 & 1))
      $this.r6s_1 = 0;
    else
      $this.r6s_1 = op;
    if (0 === (seen0 & 2))
      $this.s6s_1 = null;
    else
      $this.s6s_1 = d;
    if (0 === (seen0 & 4))
      $this.t6s_1 = null;
    else
      $this.t6s_1 = s;
    if (0 === (seen0 & 8))
      $this.u6s_1 = null;
    else
      $this.u6s_1 = t;
    return $this;
  }
  function GatewayPayload$GatewayPayload_init_$Create$(seen0, op, d, s, t, serializationConstructorMarker) {
    return GatewayPayload$GatewayPayload_init_$Init$(seen0, op, d, s, t, serializationConstructorMarker, objectCreate(protoOf(GatewayPayload)));
  }
  function GatewayPayload() {
    this.r6s_1 = 0;
    this.s6s_1 = null;
    this.t6s_1 = null;
    this.u6s_1 = null;
  }
  var HelloData$Companion$instance;
  var HelloData$$serializer$instance;
  function HelloData$$serializer$getInstance() {
    if (HelloData$$serializer$instance == null)
      new HelloData$$serializer();
    return HelloData$$serializer$instance;
  }
  function HelloData$Companion() {
  }
  function HelloData$$serializer() {
    HelloData$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.gateway.HelloData', this, 1);
    tmp0_serialDesc.oy('heartbeatInterval', true);
    this.v6s_1 = tmp0_serialDesc;
  }
  protoOf(HelloData$$serializer).w6s = function (encoder, value) {
    var tmp0_desc = this.v6s_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.x6s_1 === 0n)) {
      tmp1_output.qs(tmp0_desc, 0, value.x6s_1);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(HelloData$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.w6s(encoder, tmp instanceof HelloData ? tmp : THROW_CCE());
  };
  protoOf(HelloData$$serializer).fo = function (decoder) {
    var tmp0_desc = this.v6s_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = 0n;
    var tmp5_input = decoder.fr(tmp0_desc);
    if (tmp5_input.vr()) {
      tmp4_local0 = tmp5_input.lr(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp5_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp5_input.lr(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp5_input.gr(tmp0_desc);
    return HelloData$HelloData_init_$Create$(tmp3_bitMask0, tmp4_local0, null);
  };
  protoOf(HelloData$$serializer).do = function () {
    return this.v6s_1;
  };
  protoOf(HelloData$$serializer).dz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [LongSerializer$getInstance()];
  };
  function HelloData$HelloData_init_$Init$(seen0, heartbeatInterval, serializationConstructorMarker, $this) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, HelloData$$serializer$getInstance().v6s_1);
    }
    if (0 === (seen0 & 1))
      $this.x6s_1 = 0n;
    else
      $this.x6s_1 = heartbeatInterval;
    return $this;
  }
  function HelloData$HelloData_init_$Create$(seen0, heartbeatInterval, serializationConstructorMarker) {
    return HelloData$HelloData_init_$Init$(seen0, heartbeatInterval, serializationConstructorMarker, objectCreate(protoOf(HelloData)));
  }
  function HelloData() {
    this.x6s_1 = 0n;
  }
  var IdentifyPayload$Companion$instance;
  var IdentifyPayload$$serializer$instance;
  function IdentifyPayload$$serializer$getInstance() {
    if (IdentifyPayload$$serializer$instance == null)
      new IdentifyPayload$$serializer();
    return IdentifyPayload$$serializer$instance;
  }
  function IdentifyPayload$Companion() {
  }
  function IdentifyPayload$$serializer() {
    IdentifyPayload$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.gateway.IdentifyPayload', this, 4);
    tmp0_serialDesc.oy('token', false);
    tmp0_serialDesc.oy('properties', true);
    tmp0_serialDesc.oy('compress', true);
    tmp0_serialDesc.oy('presence', true);
    this.y6s_1 = tmp0_serialDesc;
  }
  protoOf(IdentifyPayload$$serializer).z6s = function (encoder, value) {
    var tmp0_desc = this.y6s_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    tmp1_output.us(tmp0_desc, 0, value.a6t_1);
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !equals(value.b6t_1, new IdentifyProperties())) {
      tmp1_output.ws(tmp0_desc, 1, IdentifyProperties$$serializer$getInstance(), value.b6t_1);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.c6t_1 === false)) {
      tmp1_output.ms(tmp0_desc, 2, value.c6t_1);
    }
    if (tmp1_output.ct(tmp0_desc, 3) ? true : !equals(value.d6t_1, new PresenceData())) {
      tmp1_output.ws(tmp0_desc, 3, PresenceData$$serializer$getInstance(), value.d6t_1);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(IdentifyPayload$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.z6s(encoder, tmp instanceof IdentifyPayload ? tmp : THROW_CCE());
  };
  protoOf(IdentifyPayload$$serializer).fo = function (decoder) {
    var tmp0_desc = this.y6s_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = false;
    var tmp7_local3 = null;
    var tmp8_input = decoder.fr(tmp0_desc);
    if (tmp8_input.vr()) {
      tmp4_local0 = tmp8_input.pr(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp8_input.rr(tmp0_desc, 1, IdentifyProperties$$serializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp8_input.hr(tmp0_desc, 2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp8_input.rr(tmp0_desc, 3, PresenceData$$serializer$getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp8_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp8_input.pr(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp8_input.rr(tmp0_desc, 1, IdentifyProperties$$serializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp8_input.hr(tmp0_desc, 2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp8_input.rr(tmp0_desc, 3, PresenceData$$serializer$getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp8_input.gr(tmp0_desc);
    return IdentifyPayload$IdentifyPayload_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, null);
  };
  protoOf(IdentifyPayload$$serializer).do = function () {
    return this.y6s_1;
  };
  protoOf(IdentifyPayload$$serializer).dz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [StringSerializer$getInstance(), IdentifyProperties$$serializer$getInstance(), BooleanSerializer$getInstance(), PresenceData$$serializer$getInstance()];
  };
  function IdentifyPayload$IdentifyPayload_init_$Init$(seen0, token, properties, compress, presence, serializationConstructorMarker, $this) {
    if (!(1 === (1 & seen0))) {
      throwMissingFieldException(seen0, 1, IdentifyPayload$$serializer$getInstance().y6s_1);
    }
    $this.a6t_1 = token;
    if (0 === (seen0 & 2))
      $this.b6t_1 = new IdentifyProperties();
    else
      $this.b6t_1 = properties;
    if (0 === (seen0 & 4))
      $this.c6t_1 = false;
    else
      $this.c6t_1 = compress;
    if (0 === (seen0 & 8))
      $this.d6t_1 = new PresenceData();
    else
      $this.d6t_1 = presence;
    return $this;
  }
  function IdentifyPayload$IdentifyPayload_init_$Create$(seen0, token, properties, compress, presence, serializationConstructorMarker) {
    return IdentifyPayload$IdentifyPayload_init_$Init$(seen0, token, properties, compress, presence, serializationConstructorMarker, objectCreate(protoOf(IdentifyPayload)));
  }
  function IdentifyPayload(token, properties, compress, presence) {
    properties = properties === VOID ? new IdentifyProperties() : properties;
    compress = compress === VOID ? false : compress;
    presence = presence === VOID ? new PresenceData() : presence;
    this.a6t_1 = token;
    this.b6t_1 = properties;
    this.c6t_1 = compress;
    this.d6t_1 = presence;
  }
  var IdentifyProperties$Companion$instance;
  var IdentifyProperties$$serializer$instance;
  function IdentifyProperties$$serializer$getInstance() {
    if (IdentifyProperties$$serializer$instance == null)
      new IdentifyProperties$$serializer();
    return IdentifyProperties$$serializer$instance;
  }
  function IdentifyProperties$Companion() {
  }
  function IdentifyProperties$$serializer() {
    IdentifyProperties$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.gateway.IdentifyProperties', this, 3);
    tmp0_serialDesc.oy('os', true);
    tmp0_serialDesc.oy('browser', true);
    tmp0_serialDesc.oy('device', true);
    this.e6t_1 = tmp0_serialDesc;
  }
  protoOf(IdentifyProperties$$serializer).f6t = function (encoder, value) {
    var tmp0_desc = this.e6t_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.g6t_1 === 'Windows')) {
      tmp1_output.us(tmp0_desc, 0, value.g6t_1);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.h6t_1 === 'Chrome')) {
      tmp1_output.us(tmp0_desc, 1, value.h6t_1);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.i6t_1 === '')) {
      tmp1_output.us(tmp0_desc, 2, value.i6t_1);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(IdentifyProperties$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.f6t(encoder, tmp instanceof IdentifyProperties ? tmp : THROW_CCE());
  };
  protoOf(IdentifyProperties$$serializer).fo = function (decoder) {
    var tmp0_desc = this.e6t_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_input = decoder.fr(tmp0_desc);
    if (tmp7_input.vr()) {
      tmp4_local0 = tmp7_input.pr(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp7_input.pr(tmp0_desc, 1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp7_input.pr(tmp0_desc, 2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp7_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp7_input.pr(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp7_input.pr(tmp0_desc, 1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp7_input.pr(tmp0_desc, 2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp7_input.gr(tmp0_desc);
    return IdentifyProperties$IdentifyProperties_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, null);
  };
  protoOf(IdentifyProperties$$serializer).do = function () {
    return this.e6t_1;
  };
  protoOf(IdentifyProperties$$serializer).dz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [StringSerializer$getInstance(), StringSerializer$getInstance(), StringSerializer$getInstance()];
  };
  function IdentifyProperties$IdentifyProperties_init_$Init$(seen0, os, browser, device, serializationConstructorMarker, $this) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, IdentifyProperties$$serializer$getInstance().e6t_1);
    }
    if (0 === (seen0 & 1))
      $this.g6t_1 = 'Windows';
    else
      $this.g6t_1 = os;
    if (0 === (seen0 & 2))
      $this.h6t_1 = 'Chrome';
    else
      $this.h6t_1 = browser;
    if (0 === (seen0 & 4))
      $this.i6t_1 = '';
    else
      $this.i6t_1 = device;
    return $this;
  }
  function IdentifyProperties$IdentifyProperties_init_$Create$(seen0, os, browser, device, serializationConstructorMarker) {
    return IdentifyProperties$IdentifyProperties_init_$Init$(seen0, os, browser, device, serializationConstructorMarker, objectCreate(protoOf(IdentifyProperties)));
  }
  function IdentifyProperties(os, browser, device) {
    os = os === VOID ? 'Windows' : os;
    browser = browser === VOID ? 'Chrome' : browser;
    device = device === VOID ? '' : device;
    this.g6t_1 = os;
    this.h6t_1 = browser;
    this.i6t_1 = device;
  }
  var PresenceData$Companion$instance;
  function PresenceData$Companion$getInstance() {
    PresenceData$static_init();
    return PresenceData$Companion$instance;
  }
  function PresenceData$Companion$PresenceData$Companion$$childSerializers$_anonymous__7i1uk2() {
    return new ReferenceArraySerializer(PrimitiveClasses$getInstance().tb(), StringSerializer$getInstance());
  }
  var PresenceData$$serializer$instance;
  function PresenceData$$serializer$getInstance() {
    if (PresenceData$$serializer$instance == null)
      new PresenceData$$serializer();
    return PresenceData$$serializer$instance;
  }
  var PresenceData$static_init_state;
  function PresenceData$static_init() {
    var state = PresenceData$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(PresenceData);
    }
    PresenceData$static_init_state = 0;
    try {
      if (PresenceData$Companion$instance == null)
        new PresenceData$Companion();
    } catch ($p) {
      var reason = $p;
      PresenceData$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function PresenceData$Companion() {
    PresenceData$Companion$instance = this;
    var tmp = LazyThreadSafetyMode$PUBLICATION$getInstance();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    this.j6t_1 = [null, lazy(tmp, PresenceData$Companion$PresenceData$Companion$$childSerializers$_anonymous__7i1uk2), null, null];
  }
  function PresenceData$$serializer() {
    PresenceData$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.gateway.PresenceData', this, 4);
    tmp0_serialDesc.oy('since', true);
    tmp0_serialDesc.oy('activities', true);
    tmp0_serialDesc.oy('status', true);
    tmp0_serialDesc.oy('afk', true);
    this.k6t_1 = tmp0_serialDesc;
  }
  protoOf(PresenceData$$serializer).l6t = function (encoder, value) {
    var tmp0_desc = this.k6t_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    var tmp2_cached = PresenceData$Companion$getInstance().j6t_1;
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.m6t_1 == null)) {
      tmp1_output.ys(tmp0_desc, 0, LongSerializer$getInstance(), value.m6t_1);
    }
    var tmp;
    if (tmp1_output.ct(tmp0_desc, 1)) {
      tmp = true;
    } else {
      var tmp_0 = value.n6t_1;
      // Inline function 'kotlin.emptyArray' call
      var tmp$ret$0 = [];
      tmp = !contentDeepEquals(tmp_0, tmp$ret$0);
    }
    if (tmp) {
      tmp1_output.ws(tmp0_desc, 1, tmp2_cached[1].n1(), value.n6t_1);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.o6t_1 === 'online')) {
      tmp1_output.us(tmp0_desc, 2, value.o6t_1);
    }
    if (tmp1_output.ct(tmp0_desc, 3) ? true : !(value.p6t_1 === false)) {
      tmp1_output.ms(tmp0_desc, 3, value.p6t_1);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(PresenceData$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.l6t(encoder, tmp instanceof PresenceData ? tmp : THROW_CCE());
  };
  protoOf(PresenceData$$serializer).fo = function (decoder) {
    var tmp0_desc = this.k6t_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = false;
    var tmp8_input = decoder.fr(tmp0_desc);
    var tmp9_cached = PresenceData$Companion$getInstance().j6t_1;
    if (tmp8_input.vr()) {
      tmp4_local0 = tmp8_input.tr(tmp0_desc, 0, LongSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp8_input.rr(tmp0_desc, 1, tmp9_cached[1].n1(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp8_input.pr(tmp0_desc, 2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp8_input.hr(tmp0_desc, 3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp8_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp8_input.tr(tmp0_desc, 0, LongSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp8_input.rr(tmp0_desc, 1, tmp9_cached[1].n1(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp8_input.pr(tmp0_desc, 2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp8_input.hr(tmp0_desc, 3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp8_input.gr(tmp0_desc);
    return PresenceData$PresenceData_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, null);
  };
  protoOf(PresenceData$$serializer).do = function () {
    return this.k6t_1;
  };
  protoOf(PresenceData$$serializer).dz = function () {
    var tmp0_cached = PresenceData$Companion$getInstance().j6t_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(LongSerializer$getInstance()), tmp0_cached[1].n1(), StringSerializer$getInstance(), BooleanSerializer$getInstance()];
  };
  function PresenceData$PresenceData_init_$Init$(seen0, since, activities, status, afk, serializationConstructorMarker, $this) {
    PresenceData$static_init();
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, PresenceData$$serializer$getInstance().k6t_1);
    }
    if (0 === (seen0 & 1))
      $this.m6t_1 = null;
    else
      $this.m6t_1 = since;
    if (0 === (seen0 & 2)) {
      // Inline function 'kotlin.emptyArray' call
      $this.n6t_1 = [];
    } else
      $this.n6t_1 = activities;
    if (0 === (seen0 & 4))
      $this.o6t_1 = 'online';
    else
      $this.o6t_1 = status;
    if (0 === (seen0 & 8))
      $this.p6t_1 = false;
    else
      $this.p6t_1 = afk;
    return $this;
  }
  function PresenceData$PresenceData_init_$Create$(seen0, since, activities, status, afk, serializationConstructorMarker) {
    return PresenceData$PresenceData_init_$Init$(seen0, since, activities, status, afk, serializationConstructorMarker, objectCreate(protoOf(PresenceData)));
  }
  function PresenceData(since, activities, status, afk) {
    PresenceData$Companion$getInstance();
    since = since === VOID ? null : since;
    var tmp;
    if (activities === VOID) {
      // Inline function 'kotlin.emptyArray' call
      tmp = [];
    } else {
      tmp = activities;
    }
    activities = tmp;
    status = status === VOID ? 'online' : status;
    afk = afk === VOID ? false : afk;
    PresenceData$static_init();
    this.m6t_1 = since;
    this.n6t_1 = activities;
    this.o6t_1 = status;
    this.p6t_1 = afk;
  }
  var ReadyData$Companion$instance;
  var ReadyData$$serializer$instance;
  function ReadyData$$serializer$getInstance() {
    if (ReadyData$$serializer$instance == null)
      new ReadyData$$serializer();
    return ReadyData$$serializer$instance;
  }
  function ReadyData$Companion() {
  }
  function ReadyData$$serializer() {
    ReadyData$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.gateway.ReadyData', this, 4);
    tmp0_serialDesc.oy('v', true);
    tmp0_serialDesc.oy('user', true);
    tmp0_serialDesc.oy('sessionId', true);
    tmp0_serialDesc.oy('resumeGatewayUrl', true);
    this.q6t_1 = tmp0_serialDesc;
  }
  protoOf(ReadyData$$serializer).r6t = function (encoder, value) {
    var tmp0_desc = this.q6t_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.v == null)) {
      tmp1_output.ys(tmp0_desc, 0, IntSerializer$getInstance(), value.v);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.user == null)) {
      tmp1_output.ys(tmp0_desc, 1, User$$serializer$getInstance(), value.user);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.sessionId == null)) {
      tmp1_output.ys(tmp0_desc, 2, StringSerializer$getInstance(), value.sessionId);
    }
    if (tmp1_output.ct(tmp0_desc, 3) ? true : !(value.resumeGatewayUrl == null)) {
      tmp1_output.ys(tmp0_desc, 3, StringSerializer$getInstance(), value.resumeGatewayUrl);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(ReadyData$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.r6t(encoder, tmp instanceof ReadyData ? tmp : THROW_CCE());
  };
  protoOf(ReadyData$$serializer).fo = function (decoder) {
    var tmp0_desc = this.q6t_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_input = decoder.fr(tmp0_desc);
    if (tmp8_input.vr()) {
      tmp4_local0 = tmp8_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp8_input.tr(tmp0_desc, 1, User$$serializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp8_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp8_input.tr(tmp0_desc, 3, StringSerializer$getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp8_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp8_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp8_input.tr(tmp0_desc, 1, User$$serializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp8_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp8_input.tr(tmp0_desc, 3, StringSerializer$getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp8_input.gr(tmp0_desc);
    return ReadyData$ReadyData_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, null);
  };
  protoOf(ReadyData$$serializer).do = function () {
    return this.q6t_1;
  };
  protoOf(ReadyData$$serializer).dz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(IntSerializer$getInstance()), get_nullable(User$$serializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance())];
  };
  function ReadyData$ReadyData_init_$Init$(seen0, v, user, sessionId, resumeGatewayUrl, serializationConstructorMarker, $this) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, ReadyData$$serializer$getInstance().q6t_1);
    }
    if (0 === (seen0 & 1))
      $this.v = null;
    else
      $this.v = v;
    if (0 === (seen0 & 2))
      $this.user = null;
    else
      $this.user = user;
    if (0 === (seen0 & 4))
      $this.sessionId = null;
    else
      $this.sessionId = sessionId;
    if (0 === (seen0 & 8))
      $this.resumeGatewayUrl = null;
    else
      $this.resumeGatewayUrl = resumeGatewayUrl;
    return $this;
  }
  function ReadyData$ReadyData_init_$Create$(seen0, v, user, sessionId, resumeGatewayUrl, serializationConstructorMarker) {
    return ReadyData$ReadyData_init_$Init$(seen0, v, user, sessionId, resumeGatewayUrl, serializationConstructorMarker, objectCreate(protoOf(ReadyData)));
  }
  function ReadyData() {
    this.v = null;
    this.user = null;
    this.sessionId = null;
    this.resumeGatewayUrl = null;
  }
  protoOf(ReadyData).s6t = function (_set____db54di) {
    this.v = _set____db54di;
  };
  protoOf(ReadyData).t6t = function () {
    return this.v;
  };
  protoOf(ReadyData).x5g = function (_set____db54di) {
    this.user = _set____db54di;
  };
  protoOf(ReadyData).h3a = function () {
    return this.user;
  };
  protoOf(ReadyData).u6t = function (_set____db54di) {
    this.sessionId = _set____db54di;
  };
  protoOf(ReadyData).v6t = function () {
    return this.sessionId;
  };
  protoOf(ReadyData).w6t = function (_set____db54di) {
    this.resumeGatewayUrl = _set____db54di;
  };
  protoOf(ReadyData).x6t = function () {
    return this.resumeGatewayUrl;
  };
  var ResumePayload$Companion$instance;
  var ResumePayload$$serializer$instance;
  function ResumePayload$$serializer$getInstance() {
    if (ResumePayload$$serializer$instance == null)
      new ResumePayload$$serializer();
    return ResumePayload$$serializer$instance;
  }
  function ResumePayload$Companion() {
  }
  function ResumePayload$$serializer() {
    ResumePayload$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.gateway.ResumePayload', this, 3);
    tmp0_serialDesc.oy('token', false);
    tmp0_serialDesc.oy('sessionId', false);
    tmp0_serialDesc.oy('seq', false);
    this.y6t_1 = tmp0_serialDesc;
  }
  protoOf(ResumePayload$$serializer).z6t = function (encoder, value) {
    var tmp0_desc = this.y6t_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    tmp1_output.us(tmp0_desc, 0, value.a6u_1);
    tmp1_output.us(tmp0_desc, 1, value.b6u_1);
    tmp1_output.ps(tmp0_desc, 2, value.c6u_1);
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(ResumePayload$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.z6t(encoder, tmp instanceof ResumePayload ? tmp : THROW_CCE());
  };
  protoOf(ResumePayload$$serializer).fo = function (decoder) {
    var tmp0_desc = this.y6t_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = 0;
    var tmp7_input = decoder.fr(tmp0_desc);
    if (tmp7_input.vr()) {
      tmp4_local0 = tmp7_input.pr(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp7_input.pr(tmp0_desc, 1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp7_input.kr(tmp0_desc, 2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp7_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp7_input.pr(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp7_input.pr(tmp0_desc, 1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp7_input.kr(tmp0_desc, 2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp7_input.gr(tmp0_desc);
    return ResumePayload$ResumePayload_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, null);
  };
  protoOf(ResumePayload$$serializer).do = function () {
    return this.y6t_1;
  };
  protoOf(ResumePayload$$serializer).dz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [StringSerializer$getInstance(), StringSerializer$getInstance(), IntSerializer$getInstance()];
  };
  function ResumePayload$ResumePayload_init_$Init$(seen0, token, sessionId, seq, serializationConstructorMarker, $this) {
    if (!(7 === (7 & seen0))) {
      throwMissingFieldException(seen0, 7, ResumePayload$$serializer$getInstance().y6t_1);
    }
    $this.a6u_1 = token;
    $this.b6u_1 = sessionId;
    $this.c6u_1 = seq;
    return $this;
  }
  function ResumePayload$ResumePayload_init_$Create$(seen0, token, sessionId, seq, serializationConstructorMarker) {
    return ResumePayload$ResumePayload_init_$Init$(seen0, token, sessionId, seq, serializationConstructorMarker, objectCreate(protoOf(ResumePayload)));
  }
  function ResumePayload(token, sessionId, seq) {
    this.a6u_1 = token;
    this.b6u_1 = sessionId;
    this.c6u_1 = seq;
  }
  function ReadyEvent(data) {
    this.d6u_1 = data;
    this.e6u_1 = 'READY';
  }
  function MessageCreateEvent(message) {
    this.f6u_1 = message;
    this.g6u_1 = 'MESSAGE_CREATE';
  }
  function MessageUpdateEvent(message) {
    this.h6u_1 = message;
    this.i6u_1 = 'MESSAGE_UPDATE';
  }
  function MessageDeleteGatewayEvent(data) {
    this.j6u_1 = data;
    this.k6u_1 = 'MESSAGE_DELETE';
  }
  function GuildCreateEvent(guild) {
    this.l6u_1 = guild;
    this.m6u_1 = 'GUILD_CREATE';
  }
  function PresenceUpdateGatewayEvent(data) {
    this.n6u_1 = data;
    this.o6u_1 = 'PRESENCE_UPDATE';
  }
  function UnknownEvent(type, raw) {
    this.p6u_1 = type;
    this.q6u_1 = raw;
  }
  var MessageDeleteEvent$Companion$instance;
  var MessageDeleteEvent$$serializer$instance;
  function MessageDeleteEvent$$serializer$getInstance() {
    if (MessageDeleteEvent$$serializer$instance == null)
      new MessageDeleteEvent$$serializer();
    return MessageDeleteEvent$$serializer$instance;
  }
  function MessageDeleteEvent$Companion() {
  }
  function MessageDeleteEvent$$serializer() {
    MessageDeleteEvent$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.gateway.event.MessageDeleteEvent', this, 3);
    tmp0_serialDesc.oy('id', true);
    tmp0_serialDesc.oy('channelId', true);
    tmp0_serialDesc.oy('guildId', true);
    this.r6u_1 = tmp0_serialDesc;
  }
  protoOf(MessageDeleteEvent$$serializer).s6u = function (encoder, value) {
    var tmp0_desc = this.r6u_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.id == null)) {
      tmp1_output.ys(tmp0_desc, 0, StringSerializer$getInstance(), value.id);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.channelId == null)) {
      tmp1_output.ys(tmp0_desc, 1, StringSerializer$getInstance(), value.channelId);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.guildId == null)) {
      tmp1_output.ys(tmp0_desc, 2, StringSerializer$getInstance(), value.guildId);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(MessageDeleteEvent$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.s6u(encoder, tmp instanceof MessageDeleteEvent ? tmp : THROW_CCE());
  };
  protoOf(MessageDeleteEvent$$serializer).fo = function (decoder) {
    var tmp0_desc = this.r6u_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_input = decoder.fr(tmp0_desc);
    if (tmp7_input.vr()) {
      tmp4_local0 = tmp7_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp7_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp7_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp7_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp7_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp7_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp7_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp7_input.gr(tmp0_desc);
    return MessageDeleteEvent$MessageDeleteEvent_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, null);
  };
  protoOf(MessageDeleteEvent$$serializer).do = function () {
    return this.r6u_1;
  };
  protoOf(MessageDeleteEvent$$serializer).dz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance())];
  };
  function MessageDeleteEvent$MessageDeleteEvent_init_$Init$(seen0, id, channelId, guildId, serializationConstructorMarker, $this) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, MessageDeleteEvent$$serializer$getInstance().r6u_1);
    }
    if (0 === (seen0 & 1))
      $this.id = null;
    else
      $this.id = id;
    if (0 === (seen0 & 2))
      $this.channelId = null;
    else
      $this.channelId = channelId;
    if (0 === (seen0 & 4))
      $this.guildId = null;
    else
      $this.guildId = guildId;
    return $this;
  }
  function MessageDeleteEvent$MessageDeleteEvent_init_$Create$(seen0, id, channelId, guildId, serializationConstructorMarker) {
    return MessageDeleteEvent$MessageDeleteEvent_init_$Init$(seen0, id, channelId, guildId, serializationConstructorMarker, objectCreate(protoOf(MessageDeleteEvent)));
  }
  function MessageDeleteEvent() {
    this.id = null;
    this.channelId = null;
    this.guildId = null;
  }
  protoOf(MessageDeleteEvent).e5b = function (_set____db54di) {
    this.id = _set____db54di;
  };
  protoOf(MessageDeleteEvent).f5b = function () {
    return this.id;
  };
  protoOf(MessageDeleteEvent).u5h = function (_set____db54di) {
    this.channelId = _set____db54di;
  };
  protoOf(MessageDeleteEvent).n5a = function () {
    return this.channelId;
  };
  protoOf(MessageDeleteEvent).d5c = function (_set____db54di) {
    this.guildId = _set____db54di;
  };
  protoOf(MessageDeleteEvent).e5c = function () {
    return this.guildId;
  };
  var PresenceUpdateEvent$Companion$instance;
  var PresenceUpdateEvent$$serializer$instance;
  function PresenceUpdateEvent$$serializer$getInstance() {
    if (PresenceUpdateEvent$$serializer$instance == null)
      new PresenceUpdateEvent$$serializer();
    return PresenceUpdateEvent$$serializer$instance;
  }
  function PresenceUpdateEvent$Companion() {
  }
  function PresenceUpdateEvent$$serializer() {
    PresenceUpdateEvent$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.gateway.event.PresenceUpdateEvent', this, 3);
    tmp0_serialDesc.oy('user', true);
    tmp0_serialDesc.oy('guildId', true);
    tmp0_serialDesc.oy('status', true);
    this.t6u_1 = tmp0_serialDesc;
  }
  protoOf(PresenceUpdateEvent$$serializer).u6u = function (encoder, value) {
    var tmp0_desc = this.t6u_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.user == null)) {
      tmp1_output.ys(tmp0_desc, 0, User$$serializer$getInstance(), value.user);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.guildId == null)) {
      tmp1_output.ys(tmp0_desc, 1, StringSerializer$getInstance(), value.guildId);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.status == null)) {
      tmp1_output.ys(tmp0_desc, 2, StringSerializer$getInstance(), value.status);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(PresenceUpdateEvent$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.u6u(encoder, tmp instanceof PresenceUpdateEvent ? tmp : THROW_CCE());
  };
  protoOf(PresenceUpdateEvent$$serializer).fo = function (decoder) {
    var tmp0_desc = this.t6u_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_input = decoder.fr(tmp0_desc);
    if (tmp7_input.vr()) {
      tmp4_local0 = tmp7_input.tr(tmp0_desc, 0, User$$serializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp7_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp7_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp7_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp7_input.tr(tmp0_desc, 0, User$$serializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp7_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp7_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp7_input.gr(tmp0_desc);
    return PresenceUpdateEvent$PresenceUpdateEvent_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, null);
  };
  protoOf(PresenceUpdateEvent$$serializer).do = function () {
    return this.t6u_1;
  };
  protoOf(PresenceUpdateEvent$$serializer).dz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(User$$serializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance())];
  };
  function PresenceUpdateEvent$PresenceUpdateEvent_init_$Init$(seen0, user, guildId, status, serializationConstructorMarker, $this) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, PresenceUpdateEvent$$serializer$getInstance().t6u_1);
    }
    if (0 === (seen0 & 1))
      $this.user = null;
    else
      $this.user = user;
    if (0 === (seen0 & 2))
      $this.guildId = null;
    else
      $this.guildId = guildId;
    if (0 === (seen0 & 4))
      $this.status = null;
    else
      $this.status = status;
    return $this;
  }
  function PresenceUpdateEvent$PresenceUpdateEvent_init_$Create$(seen0, user, guildId, status, serializationConstructorMarker) {
    return PresenceUpdateEvent$PresenceUpdateEvent_init_$Init$(seen0, user, guildId, status, serializationConstructorMarker, objectCreate(protoOf(PresenceUpdateEvent)));
  }
  function PresenceUpdateEvent() {
    this.user = null;
    this.guildId = null;
    this.status = null;
  }
  protoOf(PresenceUpdateEvent).x5g = function (_set____db54di) {
    this.user = _set____db54di;
  };
  protoOf(PresenceUpdateEvent).h3a = function () {
    return this.user;
  };
  protoOf(PresenceUpdateEvent).d5c = function (_set____db54di) {
    this.guildId = _set____db54di;
  };
  protoOf(PresenceUpdateEvent).e5c = function () {
    return this.guildId;
  };
  protoOf(PresenceUpdateEvent).v6u = function (_set____db54di) {
    this.status = _set____db54di;
  };
  protoOf(PresenceUpdateEvent).i3w = function () {
    return this.status;
  };
  function DiscordStream() {
  }
  var DiscordStreamFactory$instance;
  function DiscordStreamFactory$getInstance() {
    return DiscordStreamFactory$instance;
  }
  function DiscordStreamFactory() {
  }
  protoOf(DiscordStreamFactory).instance = function (token) {
    return new GatewayClient('https://discord.com/api/v10', token);
  };
  protoOf(DiscordStreamFactory).instanceWithApiHost = function (token, apiHost) {
    return new GatewayClient(apiHost, token);
  };
  function DiscordStreamListener() {
  }
  var GatewayClient$Companion$instance;
  var GatewayClient$static_init_state;
  function GatewayClient$Companion() {
    this.y6u_1 = '10';
    this.z6u_1 = 1000n;
    this.a6v_1 = 30000n;
  }
  function GatewayClient$connect($this, resume, $completion) {
    return (new GatewayClient$$connectCOROUTINE$($this, resume, $completion)).u8();
  }
  function GatewayClient$fetchGatewayUrl($this, $completion) {
    return (new GatewayClient$$fetchGatewayUrlCOROUTINE$($this, $completion)).u8();
  }
  function GatewayClient$withQuery($this, base) {
    var trimmed = trimEnd(base, charArrayOf([Char$__init__impl__fq95zl(47)]));
    return trimmed + '/?v=' + '10' + '&encoding=json';
  }
  function GatewayClient$openWebSocket($this, wsUrl, resume) {
    var ws = new WebsocketRequest();
    ws.h57(wsUrl);
    ws.g55_1 = GatewayClient$GatewayClient$openWebSocket$slambda_0($this, null);
    ws.i55_1 = GatewayClient$GatewayClient$openWebSocket$lambda($this, resume);
    ws.j55_1 = GatewayClient$GatewayClient$openWebSocket$lambda_0($this);
    ws.k55_1 = GatewayClient$GatewayClient$openWebSocket$lambda_1($this);
    $this.a6w_1 = ws;
    var tmp = $this.m6w_1;
    launch(tmp, VOID, VOID, GatewayClient$GatewayClient$openWebSocket$slambda_2(ws, $this, null));
  }
  function GatewayClient$handleFrame($this, raw, $completion) {
    return (new GatewayClient$$handleFrameCOROUTINE$($this, raw, $completion)).u8();
  }
  function GatewayClient$dispatch($this, payload) {
    var tmp0_elvis_lhs = payload.u6s_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit$instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var type = tmp;
    if (type === 'READY') {
      var tmp2 = payload.s6s_1;
      var tmp$ret$0;
      $l$block: {
        // Inline function 'work.socialhub.kdiscord.stream.internal.GatewayClient.decodeData' call
        if (tmp2 == null) {
          tmp$ret$0 = null;
          break $l$block;
        }
        var tmp_0;
        try {
          // Inline function 'kotlinx.serialization.json.decodeFromJsonElement' call
          var this_0 = InternalUtility$getInstance().c5t_1;
          // Inline function 'kotlinx.serialization.serializer' call
          var this_1 = this_0.ur();
          // Inline function 'kotlinx.serialization.internal.cast' call
          var this_2 = serializer(this_1, createKType(getKClass(ReadyData), arrayOf([]), false));
          var tmp$ret$2 = isInterface(this_2, KSerializer) ? this_2 : THROW_CCE();
          tmp_0 = this_0.f19(tmp$ret$2, tmp2);
        } catch ($p) {
          var tmp_1;
          if ($p instanceof Exception) {
            var e = $p;
            tmp_1 = null;
          } else {
            throw $p;
          }
          tmp_0 = tmp_1;
        }
        tmp$ret$0 = tmp_0;
      }
      var ready = tmp$ret$0;
      if (!(ready == null)) {
        $this.f6w_1 = ready.sessionId;
        $this.g6w_1 = ready.resumeGatewayUrl;
        $this.b6w_1 = true;
        $this.l6w_1 = 1000n;
        // Inline function 'kotlin.collections.forEach' call
        var _iterator__ex2g4s = $this.z6v_1.t();
        while (_iterator__ex2g4s.u()) {
          var element = _iterator__ex2g4s.v();
          element.onReady(ready);
        }
      }
      return Unit$instance;
    }
    if (type === 'RESUMED') {
      $this.b6w_1 = true;
      $this.l6w_1 = 1000n;
      return Unit$instance;
    }
    var event = GatewayEventSerializer$instance.z6w(type, payload.s6s_1);
    if (event instanceof ReadyEvent) {
      // Inline function 'kotlin.collections.forEach' call
      var _iterator__ex2g4s_0 = $this.z6v_1.t();
      while (_iterator__ex2g4s_0.u()) {
        var element_0 = _iterator__ex2g4s_0.v();
        element_0.onReady(event.d6u_1);
      }
    } else {
      if (event instanceof MessageCreateEvent) {
        // Inline function 'kotlin.collections.forEach' call
        var _iterator__ex2g4s_1 = $this.z6v_1.t();
        while (_iterator__ex2g4s_1.u()) {
          var element_1 = _iterator__ex2g4s_1.v();
          element_1.onMessageCreate(event.f6u_1);
        }
      } else {
        if (event instanceof MessageUpdateEvent) {
          // Inline function 'kotlin.collections.forEach' call
          var _iterator__ex2g4s_2 = $this.z6v_1.t();
          while (_iterator__ex2g4s_2.u()) {
            var element_2 = _iterator__ex2g4s_2.v();
            element_2.onMessageUpdate(event.h6u_1);
          }
        } else {
          if (event instanceof MessageDeleteGatewayEvent) {
            // Inline function 'kotlin.collections.forEach' call
            var _iterator__ex2g4s_3 = $this.z6v_1.t();
            while (_iterator__ex2g4s_3.u()) {
              var element_3 = _iterator__ex2g4s_3.v();
              element_3.onMessageDelete(event.j6u_1);
            }
          } else {
            if (event instanceof GuildCreateEvent) {
              // Inline function 'kotlin.collections.forEach' call
              var _iterator__ex2g4s_4 = $this.z6v_1.t();
              while (_iterator__ex2g4s_4.u()) {
                var element_4 = _iterator__ex2g4s_4.v();
                element_4.onGuildCreate(event.l6u_1);
              }
            } else {
              if (event instanceof PresenceUpdateGatewayEvent) {
                // Inline function 'kotlin.collections.forEach' call
                var _iterator__ex2g4s_5 = $this.z6v_1.t();
                while (_iterator__ex2g4s_5.u()) {
                  var element_5 = _iterator__ex2g4s_5.v();
                  element_5.onPresenceUpdate(event.n6u_1);
                }
              } else {
                if (event instanceof UnknownEvent) {
                  // Inline function 'kotlin.collections.forEach' call
                  var _iterator__ex2g4s_6 = $this.z6v_1.t();
                  while (_iterator__ex2g4s_6.u()) {
                    var element_6 = _iterator__ex2g4s_6.v();
                    element_6.onUnknownEvent(event.p6u_1, event.q6u_1);
                  }
                }
              }
            }
          }
        }
      }
    }
  }
  function GatewayClient$startHeartbeat($this) {
    var tmp0_safe_receiver = $this.i6w_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.b1t();
    }
    $this.h6w_1 = true;
    var tmp = $this.m6w_1;
    $this.i6w_1 = launch(tmp, VOID, VOID, GatewayClient$GatewayClient$startHeartbeat$slambda_0($this, null));
  }
  function GatewayClient$sendHeartbeat($this, $completion) {
    return (new GatewayClient$$sendHeartbeatCOROUTINE$($this, $completion)).u8();
  }
  function GatewayClient$sendIdentify($this, $completion) {
    return (new GatewayClient$$sendIdentifyCOROUTINE$($this, $completion)).u8();
  }
  function GatewayClient$sendResume($this, $completion) {
    return (new GatewayClient$$sendResumeCOROUTINE$($this, $completion)).u8();
  }
  function GatewayClient$closeSocketForReconnect($this) {
    $this.b6w_1 = false;
    var tmp0_safe_receiver = $this.i6w_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.b1t();
    }
    try {
      var tmp1_safe_receiver = $this.a6w_1;
      if (tmp1_safe_receiver == null)
        null;
      else {
        tmp1_safe_receiver.x3();
      }
    } catch ($p) {
      if ($p instanceof Exception) {
        var e = $p;
      } else {
        throw $p;
      }
    }
  }
  function GatewayClient$scheduleReconnect($this, resume) {
    if ($this.c6w_1)
      return Unit$instance;
    var tmp0_safe_receiver = $this.j6w_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.b1t();
    }
    var tmp = $this.m6w_1;
    $this.j6w_1 = launch(tmp, VOID, VOID, GatewayClient$GatewayClient$scheduleReconnect$slambda_0($this, resume, null));
  }
  function GatewayClient$dispatchError($this, e) {
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = $this.z6v_1.t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      element.onError(e);
    }
  }
  function GatewayClient$GatewayClient$start$slambda(this$0, resultContinuation) {
    this.m6y_1 = this$0;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(GatewayClient$GatewayClient$start$slambda).y2n = function ($this$launch, $completion) {
    return this.z2n($this$launch, $completion).u8();
  };
  protoOf(GatewayClient$GatewayClient$start$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.y2n(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(GatewayClient$GatewayClient$start$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 7;
            this.o6y_1 = this.m6y_1.n6w_1.t();
            this.m8_1 = 1;
            continue $sm;
          case 1:
            this.m8_1 = 2;
            suspendResult = this.o6y_1.x26(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            if (!suspendResult) {
              this.m8_1 = 6;
              continue $sm;
            }

            var raw = this.o6y_1.v();
            this.n8_1 = 4;
            this.m8_1 = 3;
            suspendResult = GatewayClient$handleFrame(this.m6y_1, raw, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 3:
            this.n8_1 = 7;
            this.m8_1 = 5;
            continue $sm;
          case 4:
            this.n8_1 = 7;
            if (this.p8_1 instanceof Exception) {
              var e = this.p8_1;
              GatewayClient$dispatchError(this.m6y_1, e);
              this.m8_1 = 5;
              continue $sm;
            } else {
              throw this.p8_1;
            }

          case 5:
            this.n8_1 = 7;
            this.m8_1 = 1;
            continue $sm;
          case 6:
            return Unit$instance;
          case 7:
            throw this.p8_1;
        }
      } catch ($p) {
        var e_0 = $p;
        if (this.n8_1 === 7) {
          throw e_0;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e_0;
        }
      }
     while (true);
  };
  protoOf(GatewayClient$GatewayClient$start$slambda).z2n = function ($this$launch, completion) {
    var i = new GatewayClient$GatewayClient$start$slambda(this.m6y_1, completion);
    i.n6y_1 = $this$launch;
    return i;
  };
  function GatewayClient$GatewayClient$start$slambda_0(this$0, resultContinuation) {
    var i = new GatewayClient$GatewayClient$start$slambda(this$0, resultContinuation);
    return constructCallableReference(function ($this$launch, $completion) {
      return i.y2n($this$launch, $completion);
    }, 1);
  }
  function GatewayClient$GatewayClient$openWebSocket$slambda(this$0, resultContinuation) {
    this.x6y_1 = this$0;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(GatewayClient$GatewayClient$openWebSocket$slambda).y55 = function (message, $completion) {
    return this.z55(message, $completion).u8();
  };
  protoOf(GatewayClient$GatewayClient$openWebSocket$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.y55(typeof tmp === 'string' ? tmp : THROW_CCE(), $completion);
  };
  protoOf(GatewayClient$GatewayClient$openWebSocket$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        if (tmp === 0) {
          this.n8_1 = 1;
          this.x6y_1.n6w_1.v28(this.y6y_1);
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
  protoOf(GatewayClient$GatewayClient$openWebSocket$slambda).z55 = function (message, completion) {
    var i = new GatewayClient$GatewayClient$openWebSocket$slambda(this.x6y_1, completion);
    i.y6y_1 = message;
    return i;
  };
  function GatewayClient$GatewayClient$openWebSocket$slambda_0(this$0, resultContinuation) {
    var i = new GatewayClient$GatewayClient$openWebSocket$slambda(this$0, resultContinuation);
    return constructCallableReference(function (message, $completion) {
      return i.y55(message, $completion);
    }, 1);
  }
  function GatewayClient$GatewayClient$openWebSocket$lambda(this$0, $resume) {
    return function (it) {
      this$0.o6w_1 = $resume;
      return Unit$instance;
    };
  }
  function GatewayClient$GatewayClient$openWebSocket$lambda_0(this$0) {
    return function (it) {
      this$0.b6w_1 = false;
      var tmp0_safe_receiver = this$0.i6w_1;
      if (tmp0_safe_receiver == null)
        null;
      else {
        tmp0_safe_receiver.b1t();
      }
      if (!this$0.c6w_1) {
        GatewayClient$scheduleReconnect(this$0, !(this$0.f6w_1 == null));
      } else {
        // Inline function 'kotlin.collections.forEach' call
        var _iterator__ex2g4s = this$0.z6v_1.t();
        while (_iterator__ex2g4s.u()) {
          var element = _iterator__ex2g4s.v();
          element.onClose();
        }
      }
      return Unit$instance;
    };
  }
  function GatewayClient$GatewayClient$openWebSocket$lambda_1(this$0) {
    return function (error) {
      GatewayClient$dispatchError(this$0, error);
      return Unit$instance;
    };
  }
  function GatewayClient$GatewayClient$openWebSocket$slambda_1($ws, this$0, resultContinuation) {
    this.h6z_1 = $ws;
    this.i6z_1 = this$0;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(GatewayClient$GatewayClient$openWebSocket$slambda_1).y2n = function ($this$launch, $completion) {
    return this.z2n($this$launch, $completion).u8();
  };
  protoOf(GatewayClient$GatewayClient$openWebSocket$slambda_1).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.y2n(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(GatewayClient$GatewayClient$openWebSocket$slambda_1).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 3;
            this.n8_1 = 2;
            this.m8_1 = 1;
            suspendResult = this.h6z_1.i57(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            this.k6z_1 = suspendResult;
            this.n8_1 = 3;
            this.m8_1 = 4;
            continue $sm;
          case 2:
            this.n8_1 = 3;
            if (this.p8_1 instanceof Exception) {
              var e = this.p8_1;
              GatewayClient$dispatchError(this.i6z_1, e);
              if (!this.i6z_1.c6w_1) {
                GatewayClient$scheduleReconnect(this.i6z_1, !(this.i6z_1.f6w_1 == null));
              }
              this.k6z_1 = Unit$instance;
              this.m8_1 = 4;
              continue $sm;
            } else {
              throw this.p8_1;
            }

          case 3:
            throw this.p8_1;
          case 4:
            this.n8_1 = 3;
            return Unit$instance;
        }
      } catch ($p) {
        var e_0 = $p;
        if (this.n8_1 === 3) {
          throw e_0;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e_0;
        }
      }
     while (true);
  };
  protoOf(GatewayClient$GatewayClient$openWebSocket$slambda_1).z2n = function ($this$launch, completion) {
    var i = new GatewayClient$GatewayClient$openWebSocket$slambda_1(this.h6z_1, this.i6z_1, completion);
    i.j6z_1 = $this$launch;
    return i;
  };
  function GatewayClient$GatewayClient$openWebSocket$slambda_2($ws, this$0, resultContinuation) {
    var i = new GatewayClient$GatewayClient$openWebSocket$slambda_1($ws, this$0, resultContinuation);
    return constructCallableReference(function ($this$launch, $completion) {
      return i.y2n($this$launch, $completion);
    }, 1);
  }
  function GatewayClient$GatewayClient$startHeartbeat$slambda(this$0, resultContinuation) {
    this.t6z_1 = this$0;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(GatewayClient$GatewayClient$startHeartbeat$slambda).y2n = function ($this$launch, $completion) {
    return this.z2n($this$launch, $completion).u8();
  };
  protoOf(GatewayClient$GatewayClient$startHeartbeat$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.y2n(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(GatewayClient$GatewayClient$startHeartbeat$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 7;
            this.m8_1 = 1;
            var tmp0 = this.t6z_1.d6w_1;
            var other = Random$Default$getInstance().lh();
            suspendResult = delay(numberToLong(toNumber(tmp0) * other), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            this.m8_1 = 2;
            continue $sm;
          case 2:
            if (!get_isActive(this.u6z_1)) {
              this.m8_1 = 6;
              continue $sm;
            }

            if (!this.t6z_1.h6w_1) {
              GatewayClient$closeSocketForReconnect(this.t6z_1);
              GatewayClient$scheduleReconnect(this.t6z_1, true);
              this.m8_1 = 6;
              continue $sm;
            } else {
              this.m8_1 = 3;
              continue $sm;
            }

          case 3:
            this.t6z_1.h6w_1 = false;
            this.m8_1 = 4;
            suspendResult = GatewayClient$sendHeartbeat(this.t6z_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 4:
            this.m8_1 = 5;
            suspendResult = delay(this.t6z_1.d6w_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 5:
            this.m8_1 = 2;
            continue $sm;
          case 6:
            return Unit$instance;
          case 7:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 7) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  protoOf(GatewayClient$GatewayClient$startHeartbeat$slambda).z2n = function ($this$launch, completion) {
    var i = new GatewayClient$GatewayClient$startHeartbeat$slambda(this.t6z_1, completion);
    i.u6z_1 = $this$launch;
    return i;
  };
  function GatewayClient$GatewayClient$startHeartbeat$slambda_0(this$0, resultContinuation) {
    var i = new GatewayClient$GatewayClient$startHeartbeat$slambda(this$0, resultContinuation);
    return constructCallableReference(function ($this$launch, $completion) {
      return i.y2n($this$launch, $completion);
    }, 1);
  }
  function GatewayClient$GatewayClient$scheduleReconnect$slambda(this$0, $resume, resultContinuation) {
    this.d70_1 = this$0;
    this.e70_1 = $resume;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(GatewayClient$GatewayClient$scheduleReconnect$slambda).y2n = function ($this$launch, $completion) {
    return this.z2n($this$launch, $completion).u8();
  };
  protoOf(GatewayClient$GatewayClient$scheduleReconnect$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.y2n(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(GatewayClient$GatewayClient$scheduleReconnect$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 3;
            this.m8_1 = 1;
            suspendResult = delay(this.d70_1.l6w_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var tmp_0 = this.d70_1;
            var this_0 = this.d70_1.l6w_1;
            var a = multiply(this_0, fromInt(2));
            tmp_0.l6w_1 = a <= 30000n ? a : 30000n;
            if (this.d70_1.c6w_1)
              return Unit$instance;
            this.m8_1 = 2;
            suspendResult = GatewayClient$connect(this.d70_1, this.e70_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            return Unit$instance;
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
  protoOf(GatewayClient$GatewayClient$scheduleReconnect$slambda).z2n = function ($this$launch, completion) {
    var i = new GatewayClient$GatewayClient$scheduleReconnect$slambda(this.d70_1, this.e70_1, completion);
    i.f70_1 = $this$launch;
    return i;
  };
  function GatewayClient$GatewayClient$scheduleReconnect$slambda_0(this$0, $resume, resultContinuation) {
    var i = new GatewayClient$GatewayClient$scheduleReconnect$slambda(this$0, $resume, resultContinuation);
    return constructCallableReference(function ($this$launch, $completion) {
      return i.y2n($this$launch, $completion);
    }, 1);
  }
  function GatewayClient$$start$suspendBridgeCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.o70_1 = _this__u8e3s4;
  }
  protoOf(GatewayClient$$start$suspendBridgeCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 4;
            if (this.o70_1.start === protoOf(GatewayClient).start) {
              this.m8_1 = 2;
              suspendResult = this.o70_1.w6u(this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.m8_1 = 1;
              suspendResult = await_0(this.o70_1.start(), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 1:
            this.m8_1 = 3;
            continue $sm;
          case 2:
            this.m8_1 = 3;
            continue $sm;
          case 3:
            return Unit$instance;
          case 4:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 4) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  function GatewayClient$$connectCOROUTINE$(_this__u8e3s4, resume, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.j6v_1 = _this__u8e3s4;
    this.k6v_1 = resume;
  }
  protoOf(GatewayClient$$connectCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 6;
            if (this.j6v_1.c6w_1)
              return Unit$instance;
            this.n8_1 = 5;
            if (this.k6v_1) {
              var tmp0_elvis_lhs = this.j6v_1.g6w_1;
              if (tmp0_elvis_lhs == null) {
                this.m8_1 = 2;
                suspendResult = GatewayClient$fetchGatewayUrl(this.j6v_1, this);
                if (suspendResult === get_COROUTINE_SUSPENDED()) {
                  return suspendResult;
                }
                continue $sm;
              } else {
                this.m6v_1 = tmp0_elvis_lhs;
                this.m8_1 = 3;
                continue $sm;
              }
            } else {
              this.m8_1 = 1;
              suspendResult = GatewayClient$fetchGatewayUrl(this.j6v_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 1:
            this.l6v_1 = suspendResult;
            this.m8_1 = 4;
            continue $sm;
          case 2:
            this.m6v_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 3:
            this.l6v_1 = this.m6v_1;
            this.m8_1 = 4;
            continue $sm;
          case 4:
            var base = this.l6v_1;
            GatewayClient$openWebSocket(this.j6v_1, GatewayClient$withQuery(this.j6v_1, base), this.k6v_1);
            this.n8_1 = 6;
            this.m8_1 = 7;
            continue $sm;
          case 5:
            this.n8_1 = 6;
            if (this.p8_1 instanceof Exception) {
              var e = this.p8_1;
              GatewayClient$dispatchError(this.j6v_1, e);
              GatewayClient$scheduleReconnect(this.j6v_1, this.k6v_1);
              this.m8_1 = 7;
              continue $sm;
            } else {
              throw this.p8_1;
            }

          case 6:
            throw this.p8_1;
          case 7:
            this.n8_1 = 6;
            return Unit$instance;
        }
      } catch ($p) {
        var e_0 = $p;
        if (this.n8_1 === 6) {
          throw e_0;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e_0;
        }
      }
     while (true);
  };
  function GatewayClient$$fetchGatewayUrlCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.v6v_1 = _this__u8e3s4;
  }
  protoOf(GatewayClient$$fetchGatewayUrlCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 2;
            this.m8_1 = 1;
            suspendResult = GatewayResource$getGateway$virtualSuspendBridge(this.v6v_1.y6v_1.gateway(), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var response = suspendResult;
            var tmp0_elvis_lhs = response.data.url;
            var tmp_0;
            if (tmp0_elvis_lhs == null) {
              throw IllegalStateException$IllegalStateException_init_$Create$('Gateway URL is null in response');
            } else {
              tmp_0 = tmp0_elvis_lhs;
            }

            return tmp_0;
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
  function GatewayClient$$handleFrameCOROUTINE$(_this__u8e3s4, raw, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.x6w_1 = _this__u8e3s4;
    this.y6w_1 = raw;
  }
  protoOf(GatewayClient$$handleFrameCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 6;
            var tmp0 = InternalUtility$getInstance().c5t_1;
            var string = this.y6w_1;
            var this_0 = tmp0.ur();
            var this_1 = serializer(this_0, createKType(getKClass(GatewayPayload), arrayOf([]), false));
            var payload = tmp0.d19(isInterface(this_1, KSerializer) ? this_1 : THROW_CCE(), string);
            var tmp0_safe_receiver = payload.t6s_1;
            if (tmp0_safe_receiver == null)
              null;
            else {
              this.x6w_1.e6w_1 = tmp0_safe_receiver;
            }

            var tmp1_subject = payload.r6s_1;
            if (tmp1_subject === 10) {
              this.x6w_1;
              var tmp2 = payload.s6s_1;
              var tmp$ret$0;
              l$ret$1: do {
                if (tmp2 == null) {
                  tmp$ret$0 = null;
                  break l$ret$1;
                }
                var tmp_0;
                try {
                  var this_2 = InternalUtility$getInstance().c5t_1;
                  var this_3 = this_2.ur();
                  var this_4 = serializer(this_3, createKType(getKClass(HelloData), arrayOf([]), false));
                  tmp_0 = this_2.f19(isInterface(this_4, KSerializer) ? this_4 : THROW_CCE(), tmp2);
                } catch ($p) {
                  var tmp_1;
                  if ($p instanceof Exception) {
                    var e = $p;
                    tmp_1 = null;
                  } else {
                    throw $p;
                  }
                  tmp_0 = tmp_1;
                }
                tmp$ret$0 = tmp_0;
              }
               while (false);
              var hello = tmp$ret$0;
              var tmp3_elvis_lhs = hello == null ? null : hello.x6s_1;
              this.x6w_1.d6w_1 = tmp3_elvis_lhs == null ? 0n : tmp3_elvis_lhs;
              GatewayClient$startHeartbeat(this.x6w_1);
              if (this.x6w_1.o6w_1 && !(this.x6w_1.f6w_1 == null) && !(this.x6w_1.e6w_1 == null)) {
                this.m8_1 = 3;
                suspendResult = GatewayClient$sendResume(this.x6w_1, this);
                if (suspendResult === get_COROUTINE_SUSPENDED()) {
                  return suspendResult;
                }
                continue $sm;
              } else {
                this.m8_1 = 2;
                suspendResult = GatewayClient$sendIdentify(this.x6w_1, this);
                if (suspendResult === get_COROUTINE_SUSPENDED()) {
                  return suspendResult;
                }
                continue $sm;
              }
            } else {
              if (tmp1_subject === 1) {
                this.m8_1 = 1;
                suspendResult = GatewayClient$sendHeartbeat(this.x6w_1, this);
                if (suspendResult === get_COROUTINE_SUSPENDED()) {
                  return suspendResult;
                }
                continue $sm;
              } else {
                if (tmp1_subject === 11) {
                  this.x6w_1.h6w_1 = true;
                  this.m8_1 = 5;
                  continue $sm;
                } else {
                  if (tmp1_subject === 7) {
                    GatewayClient$closeSocketForReconnect(this.x6w_1);
                    GatewayClient$scheduleReconnect(this.x6w_1, true);
                    this.m8_1 = 5;
                    continue $sm;
                  } else {
                    if (tmp1_subject === 9) {
                      var tmp_2 = payload.s6s_1;
                      var tmp4_safe_receiver = tmp_2 instanceof JsonPrimitive ? tmp_2 : null;
                      var tmp5_safe_receiver = tmp4_safe_receiver == null ? null : tmp4_safe_receiver.p1b();
                      var tmp6_elvis_lhs = tmp5_safe_receiver == null ? null : toBoolean(tmp5_safe_receiver);
                      var resumable = tmp6_elvis_lhs == null ? false : tmp6_elvis_lhs;
                      if (!resumable) {
                        this.x6w_1.f6w_1 = null;
                        this.x6w_1.e6w_1 = null;
                      }
                      GatewayClient$closeSocketForReconnect(this.x6w_1);
                      GatewayClient$scheduleReconnect(this.x6w_1, resumable);
                      this.m8_1 = 5;
                      continue $sm;
                    } else {
                      if (tmp1_subject === 0) {
                        GatewayClient$dispatch(this.x6w_1, payload);
                        this.m8_1 = 5;
                        continue $sm;
                      } else {
                        this.m8_1 = 5;
                        continue $sm;
                      }
                    }
                  }
                }
              }
            }

          case 1:
            this.m8_1 = 5;
            continue $sm;
          case 2:
            this.m8_1 = 4;
            continue $sm;
          case 3:
            this.m8_1 = 4;
            continue $sm;
          case 4:
            this.m8_1 = 5;
            continue $sm;
          case 5:
            return Unit$instance;
          case 6:
            throw this.p8_1;
        }
      } catch ($p_0) {
        var e_0 = $p_0;
        if (this.n8_1 === 6) {
          throw e_0;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e_0;
        }
      }
     while (true);
  };
  function GatewayClient$$sendHeartbeatCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.i6x_1 = _this__u8e3s4;
  }
  protoOf(GatewayClient$$sendHeartbeatCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 3;
            var tmp0_safe_receiver = this.i6x_1.e6w_1;
            var tmp_0;
            if (tmp0_safe_receiver == null) {
              tmp_0 = null;
            } else {
              tmp_0 = JsonPrimitive_0(tmp0_safe_receiver);
            }

            var tmp1_elvis_lhs = tmp_0;
            var seq = tmp1_elvis_lhs == null ? JsonNull$getInstance() : tmp1_elvis_lhs;
            var builder = new JsonObjectBuilder();
            builder.c1c('op', JsonPrimitive_0(1));
            builder.c1c('d', seq);
            var json = builder.r1a();
            var tmp2_safe_receiver = this.i6x_1.a6w_1;
            if (tmp2_safe_receiver == null) {
              this.j6x_1 = null;
              this.m8_1 = 2;
              continue $sm;
            } else {
              this.m8_1 = 1;
              suspendResult = tmp2_safe_receiver.j57(json.toString(), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 1:
            this.j6x_1 = Unit$instance;
            this.m8_1 = 2;
            continue $sm;
          case 2:
            return Unit$instance;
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
  function GatewayClient$$sendIdentifyCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.s6x_1 = _this__u8e3s4;
  }
  protoOf(GatewayClient$$sendIdentifyCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 3;
            var identify = new IdentifyPayload(this.s6x_1.x6v_1);
            var builder = new JsonObjectBuilder();
            builder.c1c('op', JsonPrimitive_0(2));
            var this_0 = InternalUtility$getInstance().c5t_1;
            var this_1 = this_0.ur();
            var this_2 = serializer(this_1, createKType(getKClass(IdentifyPayload), arrayOf([]), false));
            builder.c1c('d', this_0.e19(isInterface(this_2, KSerializer) ? this_2 : THROW_CCE(), identify));
            var json = builder.r1a();
            var tmp0_safe_receiver = this.s6x_1.a6w_1;
            if (tmp0_safe_receiver == null) {
              this.t6x_1 = null;
              this.m8_1 = 2;
              continue $sm;
            } else {
              this.m8_1 = 1;
              suspendResult = tmp0_safe_receiver.j57(json.toString(), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 1:
            this.t6x_1 = Unit$instance;
            this.m8_1 = 2;
            continue $sm;
          case 2:
            return Unit$instance;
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
  function GatewayClient$$sendResumeCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.c6y_1 = _this__u8e3s4;
  }
  protoOf(GatewayClient$$sendResumeCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 3;
            var resume = new ResumePayload(this.c6y_1.x6v_1, ensureNotNull(this.c6y_1.f6w_1), ensureNotNull(this.c6y_1.e6w_1));
            var builder = new JsonObjectBuilder();
            builder.c1c('op', JsonPrimitive_0(6));
            var this_0 = InternalUtility$getInstance().c5t_1;
            var this_1 = this_0.ur();
            var this_2 = serializer(this_1, createKType(getKClass(ResumePayload), arrayOf([]), false));
            builder.c1c('d', this_0.e19(isInterface(this_2, KSerializer) ? this_2 : THROW_CCE(), resume));
            var json = builder.r1a();
            var tmp0_safe_receiver = this.c6y_1.a6w_1;
            if (tmp0_safe_receiver == null) {
              this.d6y_1 = null;
              this.m8_1 = 2;
              continue $sm;
            } else {
              this.m8_1 = 1;
              suspendResult = tmp0_safe_receiver.j57(json.toString(), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 1:
            this.d6y_1 = Unit$instance;
            this.m8_1 = 2;
            continue $sm;
          case 2:
            return Unit$instance;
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
  function GatewayClient(apiHost, token) {
    this.w6v_1 = apiHost;
    this.x6v_1 = token;
    this.y6v_1 = DiscordFactory$instance.instanceWithApiHost(this.x6v_1, this.w6v_1);
    // Inline function 'kotlin.collections.mutableListOf' call
    this.z6v_1 = ArrayList$ArrayList_init_$Create$();
    this.a6w_1 = null;
    this.b6w_1 = false;
    this.c6w_1 = false;
    this.d6w_1 = 0n;
    this.e6w_1 = null;
    this.f6w_1 = null;
    this.g6w_1 = null;
    this.h6w_1 = true;
    this.i6w_1 = null;
    this.j6w_1 = null;
    this.k6w_1 = null;
    this.l6w_1 = 1000n;
    this.m6w_1 = CoroutineScope_0(Dispatchers$getInstance().q22_1.yf(SupervisorJob()));
    this.n6w_1 = Channel(2147483647);
    this.o6w_1 = false;
  }
  protoOf(GatewayClient).addEventListener = function (listener) {
    this.z6v_1.c1(listener);
  };
  protoOf(GatewayClient).removeEventListener = function (listener) {
    this.z6v_1.r2(listener);
  };
  protoOf(GatewayClient).isConnected = function () {
    return this.b6w_1;
  };
  protoOf(GatewayClient).w6u = function ($completion) {
    if (this.b6w_1)
      return Unit$instance;
    this.c6w_1 = false;
    this.m6w_1 = CoroutineScope_0(Dispatchers$getInstance().q22_1.yf(SupervisorJob()));
    this.n6w_1 = Channel(2147483647);
    this.l6w_1 = 1000n;
    var tmp = this.m6w_1;
    this.k6w_1 = launch(tmp, VOID, VOID, GatewayClient$GatewayClient$start$slambda_0(this, null));
    return GatewayClient$connect(this, false, $completion);
  };
  protoOf(GatewayClient).start = function () {
    var tmp = this;
    return promisify(function ($completion) {
      return tmp.w6u($completion);
    });
  };
  protoOf(GatewayClient).x6u = function ($completion) {
    return (new GatewayClient$$start$suspendBridgeCOROUTINE$(this, $completion)).u8();
  };
  protoOf(GatewayClient).stop = function () {
    this.c6w_1 = true;
    var tmp0_safe_receiver = this.j6w_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.b1t();
    }
    var tmp1_safe_receiver = this.i6w_1;
    if (tmp1_safe_receiver == null)
      null;
    else {
      tmp1_safe_receiver.b1t();
    }
    var tmp2_safe_receiver = this.k6w_1;
    if (tmp2_safe_receiver == null)
      null;
    else {
      tmp2_safe_receiver.b1t();
    }
    try {
      var tmp3_safe_receiver = this.a6w_1;
      if (tmp3_safe_receiver == null)
        null;
      else {
        tmp3_safe_receiver.x3();
      }
    } catch ($p) {
      if ($p instanceof Exception) {
        var e = $p;
      } else {
        throw $p;
      }
    }
    cancel(this.m6w_1);
    this.b6w_1 = false;
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = this.z6v_1.t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      element.onClose();
    }
  };
  var GatewayEventSerializer$instance;
  function GatewayEventSerializer() {
  }
  protoOf(GatewayEventSerializer).z6w = function (type, data) {
    if (data == null) {
      return new UnknownEvent(type, 'null');
    }
    var tmp;
    try {
      switch (type) {
        case 'READY':
          // Inline function 'work.socialhub.kdiscord.stream.internal.GatewayEventSerializer.decodeAs' call

          // Inline function 'kotlinx.serialization.json.decodeFromJsonElement' call

          var this_0 = InternalUtility$getInstance().c5t_1;
          // Inline function 'kotlinx.serialization.serializer' call

          var this_1 = this_0.ur();
          // Inline function 'kotlinx.serialization.internal.cast' call

          var this_2 = serializer(this_1, createKType(getKClass(ReadyData), arrayOf([]), false));
          var tmp$ret$2 = isInterface(this_2, KSerializer) ? this_2 : THROW_CCE();
          var tmp$ret$0 = this_0.f19(tmp$ret$2, data);
          var tmp_0 = new ReadyEvent(tmp$ret$0);
          break;
        case 'MESSAGE_CREATE':
          // Inline function 'work.socialhub.kdiscord.stream.internal.GatewayEventSerializer.decodeAs' call

          // Inline function 'kotlinx.serialization.json.decodeFromJsonElement' call

          var this_3 = InternalUtility$getInstance().c5t_1;
          // Inline function 'kotlinx.serialization.serializer' call

          var this_4 = this_3.ur();
          // Inline function 'kotlinx.serialization.internal.cast' call

          var this_5 = serializer(this_4, createKType(getKClass(Message), arrayOf([]), false));
          var tmp$ret$6 = isInterface(this_5, KSerializer) ? this_5 : THROW_CCE();
          var tmp$ret$4 = this_3.f19(tmp$ret$6, data);
          tmp_0 = new MessageCreateEvent(tmp$ret$4);
          break;
        case 'MESSAGE_UPDATE':
          // Inline function 'work.socialhub.kdiscord.stream.internal.GatewayEventSerializer.decodeAs' call

          // Inline function 'kotlinx.serialization.json.decodeFromJsonElement' call

          var this_6 = InternalUtility$getInstance().c5t_1;
          // Inline function 'kotlinx.serialization.serializer' call

          var this_7 = this_6.ur();
          // Inline function 'kotlinx.serialization.internal.cast' call

          var this_8 = serializer(this_7, createKType(getKClass(Message), arrayOf([]), false));
          var tmp$ret$10 = isInterface(this_8, KSerializer) ? this_8 : THROW_CCE();
          var tmp$ret$8 = this_6.f19(tmp$ret$10, data);
          tmp_0 = new MessageUpdateEvent(tmp$ret$8);
          break;
        case 'MESSAGE_DELETE':
          // Inline function 'work.socialhub.kdiscord.stream.internal.GatewayEventSerializer.decodeAs' call

          // Inline function 'kotlinx.serialization.json.decodeFromJsonElement' call

          var this_9 = InternalUtility$getInstance().c5t_1;
          // Inline function 'kotlinx.serialization.serializer' call

          var this_10 = this_9.ur();
          // Inline function 'kotlinx.serialization.internal.cast' call

          var this_11 = serializer(this_10, createKType(getKClass(MessageDeleteEvent), arrayOf([]), false));
          var tmp$ret$14 = isInterface(this_11, KSerializer) ? this_11 : THROW_CCE();
          var tmp$ret$12 = this_9.f19(tmp$ret$14, data);
          tmp_0 = new MessageDeleteGatewayEvent(tmp$ret$12);
          break;
        case 'GUILD_CREATE':
          // Inline function 'work.socialhub.kdiscord.stream.internal.GatewayEventSerializer.decodeAs' call

          // Inline function 'kotlinx.serialization.json.decodeFromJsonElement' call

          var this_12 = InternalUtility$getInstance().c5t_1;
          // Inline function 'kotlinx.serialization.serializer' call

          var this_13 = this_12.ur();
          // Inline function 'kotlinx.serialization.internal.cast' call

          var this_14 = serializer(this_13, createKType(getKClass(Guild), arrayOf([]), false));
          var tmp$ret$18 = isInterface(this_14, KSerializer) ? this_14 : THROW_CCE();
          var tmp$ret$16 = this_12.f19(tmp$ret$18, data);
          tmp_0 = new GuildCreateEvent(tmp$ret$16);
          break;
        case 'PRESENCE_UPDATE':
          // Inline function 'work.socialhub.kdiscord.stream.internal.GatewayEventSerializer.decodeAs' call

          // Inline function 'kotlinx.serialization.json.decodeFromJsonElement' call

          var this_15 = InternalUtility$getInstance().c5t_1;
          // Inline function 'kotlinx.serialization.serializer' call

          var this_16 = this_15.ur();
          // Inline function 'kotlinx.serialization.internal.cast' call

          var this_17 = serializer(this_16, createKType(getKClass(PresenceUpdateEvent), arrayOf([]), false));
          var tmp$ret$22 = isInterface(this_17, KSerializer) ? this_17 : THROW_CCE();
          var tmp$ret$20 = this_15.f19(tmp$ret$22, data);
          tmp_0 = new PresenceUpdateGatewayEvent(tmp$ret$20);
          break;
        default:
          tmp_0 = new UnknownEvent(type, toString(data));
          break;
      }
      tmp = tmp_0;
    } catch ($p) {
      var tmp_1;
      if ($p instanceof Exception) {
        var e = $p;
        tmp_1 = new UnknownEvent(type, toString(data));
      } else {
        throw $p;
      }
      tmp = tmp_1;
    }
    return tmp;
  };
  //region block: post-declaration
  protoOf(GatewayPayload$$serializer).ez = typeParametersSerializers;
  protoOf(HelloData$$serializer).ez = typeParametersSerializers;
  protoOf(IdentifyPayload$$serializer).ez = typeParametersSerializers;
  protoOf(IdentifyProperties$$serializer).ez = typeParametersSerializers;
  protoOf(PresenceData$$serializer).ez = typeParametersSerializers;
  protoOf(ReadyData$$serializer).ez = typeParametersSerializers;
  protoOf(ResumePayload$$serializer).ez = typeParametersSerializers;
  protoOf(MessageDeleteEvent$$serializer).ez = typeParametersSerializers;
  protoOf(PresenceUpdateEvent$$serializer).ez = typeParametersSerializers;
  //endregion
  //region block: init
  GatewayPayload$Companion$instance = new GatewayPayload$Companion();
  HelloData$Companion$instance = new HelloData$Companion();
  IdentifyPayload$Companion$instance = new IdentifyPayload$Companion();
  IdentifyProperties$Companion$instance = new IdentifyProperties$Companion();
  PresenceData$static_init_state = 1;
  ReadyData$Companion$instance = new ReadyData$Companion();
  ResumePayload$Companion$instance = new ResumePayload$Companion();
  MessageDeleteEvent$Companion$instance = new MessageDeleteEvent$Companion();
  PresenceUpdateEvent$Companion$instance = new PresenceUpdateEvent$Companion();
  DiscordStreamFactory$instance = new DiscordStreamFactory();
  GatewayClient$Companion$instance = new GatewayClient$Companion();
  GatewayClient$static_init_state = 1;
  GatewayEventSerializer$instance = new GatewayEventSerializer();
  //endregion
  //region block: exports
  function $jsExportAll$(_) {
    var work = _.work || (_.work = {});
    var socialhub = work.socialhub || (work.socialhub = {});
    var kdiscord = socialhub.kdiscord || (socialhub.kdiscord = {});
    var entity = kdiscord.entity || (kdiscord.entity = {});
    var gateway = entity.gateway || (entity.gateway = {});
    gateway.ReadyData = ReadyData;
    var work_0 = _.work || (_.work = {});
    var socialhub_0 = work_0.socialhub || (work_0.socialhub = {});
    var kdiscord_0 = socialhub_0.kdiscord || (socialhub_0.kdiscord = {});
    var entity_0 = kdiscord_0.entity || (kdiscord_0.entity = {});
    var gateway_0 = entity_0.gateway || (entity_0.gateway = {});
    var event = gateway_0.event || (gateway_0.event = {});
    event.MessageDeleteEvent = MessageDeleteEvent;
    var work_1 = _.work || (_.work = {});
    var socialhub_1 = work_1.socialhub || (work_1.socialhub = {});
    var kdiscord_1 = socialhub_1.kdiscord || (socialhub_1.kdiscord = {});
    var entity_1 = kdiscord_1.entity || (kdiscord_1.entity = {});
    var gateway_1 = entity_1.gateway || (entity_1.gateway = {});
    var event_0 = gateway_1.event || (gateway_1.event = {});
    event_0.PresenceUpdateEvent = PresenceUpdateEvent;
    var work_2 = _.work || (_.work = {});
    var socialhub_2 = work_2.socialhub || (work_2.socialhub = {});
    var kdiscord_2 = socialhub_2.kdiscord || (socialhub_2.kdiscord = {});
    var stream = kdiscord_2.stream || (kdiscord_2.stream = {});
    var work_3 = _.work || (_.work = {});
    var socialhub_3 = work_3.socialhub || (work_3.socialhub = {});
    var kdiscord_3 = socialhub_3.kdiscord || (socialhub_3.kdiscord = {});
    var stream_0 = kdiscord_3.stream || (kdiscord_3.stream = {});
    defineProp(stream_0, 'DiscordStreamFactory', DiscordStreamFactory$getInstance, VOID, true);
    var work_4 = _.work || (_.work = {});
    var socialhub_4 = work_4.socialhub || (work_4.socialhub = {});
    var kdiscord_4 = socialhub_4.kdiscord || (socialhub_4.kdiscord = {});
    var stream_1 = kdiscord_4.stream || (kdiscord_4.stream = {});
  }
  $jsExportAll$(_);
  _.$jsExportAll$ = $jsExportAll$;
  _.$_$ = _.$_$ || {};
  _.$_$.a = DiscordStreamFactory$instance;
  //endregion
  return _;
}));

//# sourceMappingURL=kdiscord-stream.js.map
