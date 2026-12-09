(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js', './kotlinx-serialization-kotlinx-serialization-core.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'), require('./kotlinx-serialization-kotlinx-serialization-core.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'kotlinx-serialization-kotlinx-serialization-json'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'kotlinx-serialization-kotlinx-serialization-json'.");
    }
    if (typeof globalThis['kotlinx-serialization-kotlinx-serialization-core'] === 'undefined') {
      throw new Error("Error loading module 'kotlinx-serialization-kotlinx-serialization-json'. Its dependency 'kotlinx-serialization-kotlinx-serialization-core' was not found. Please, check whether 'kotlinx-serialization-kotlinx-serialization-core' is loaded prior to 'kotlinx-serialization-kotlinx-serialization-json'.");
    }
    globalThis['kotlinx-serialization-kotlinx-serialization-json'] = factory(typeof globalThis['kotlinx-serialization-kotlinx-serialization-json'] === 'undefined' ? {} : globalThis['kotlinx-serialization-kotlinx-serialization-json'], globalThis['kotlin-kotlin-stdlib'], globalThis['kotlinx-serialization-kotlinx-serialization-core']);
  }
}(function (_, kotlin_kotlin, kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var Unit$instance = kotlin_kotlin.$_$.d3;
  var staticInitializationFailureWithClassName = kotlin_kotlin.$_$.cc;
  var staticInitializationFailure = kotlin_kotlin.$_$.m9;
  var EmptySerializersModule = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.f2;
  var protoOf = kotlin_kotlin.$_$.bc;
  var initMetadataForObject = kotlin_kotlin.$_$.ib;
  var VOID = kotlin_kotlin.$_$.c;
  var initMetadataForClass = kotlin_kotlin.$_$.cb;
  var toString = kotlin_kotlin.$_$.fc;
  var IllegalArgumentException$IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.n4;
  var charSequenceLength = kotlin_kotlin.$_$.qa;
  var charSequenceGet = kotlin_kotlin.$_$.pa;
  var Char$__init__impl__fq95zl = kotlin_kotlin.$_$.h;
  var equals = kotlin_kotlin.$_$.va;
  var toString_0 = kotlin_kotlin.$_$.fh;
  var Enum = kotlin_kotlin.$_$.vf;
  var Decoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.p1;
  var CompositeDecoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.n1;
  var initMetadataForInterface = kotlin_kotlin.$_$.gb;
  var initMetadataForCompanion = kotlin_kotlin.$_$.db;
  var SerializerFactory = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.a2;
  var hashCode = kotlin_kotlin.$_$.bb;
  var StringBuilder$StringBuilder_init_$Create$ = kotlin_kotlin.$_$.b4;
  var ensureNotNull = kotlin_kotlin.$_$.vg;
  var THROW_CCE = kotlin_kotlin.$_$.eg;
  var KtMap = kotlin_kotlin.$_$.p5;
  var numberRangeToNumber = kotlin_kotlin.$_$.yb;
  var ClosedRange = kotlin_kotlin.$_$.jc;
  var isInterface = kotlin_kotlin.$_$.rb;
  var contains = kotlin_kotlin.$_$.nc;
  var convertToInt = kotlin_kotlin.$_$.t9;
  var NumberFormatException$NumberFormatException_init_$Create$ = kotlin_kotlin.$_$.y4;
  var toDoubleOrNull = kotlin_kotlin.$_$.te;
  var toDouble = kotlin_kotlin.$_$.ue;
  var IllegalStateException$IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.r4;
  var KtList = kotlin_kotlin.$_$.n5;
  var getKClassFromExpression = kotlin_kotlin.$_$.uc;
  var getBooleanHashCode = kotlin_kotlin.$_$.ya;
  var getStringHashCode = kotlin_kotlin.$_$.ab;
  var StringCompanionObject$instance = kotlin_kotlin.$_$.q2;
  var serializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.v;
  var InlinePrimitiveDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.v1;
  var SerializableWith = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.m2;
  var LinkedHashMap$LinkedHashMap_init_$Create$ = kotlin_kotlin.$_$.r3;
  var PolymorphicKind$SEALED$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.a;
  var buildSerialDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.j1;
  var noWhenBranchMatchedException = kotlin_kotlin.$_$.ch;
  var KSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.k2;
  var PrimitiveKind$STRING$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.b;
  var SerialKind$ENUM$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.d;
  var MapSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.t;
  var SerialDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.g1;
  var ListSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.s;
  var PrimitiveSerialDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.c1;
  var toLongOrNull = kotlin_kotlin.$_$.ye;
  var toULongOrNull = kotlin_kotlin.$_$.df;
  var ULong = kotlin_kotlin.$_$.lg;
  var ULong$Companion$getInstance = kotlin_kotlin.$_$.b3;
  var serializer_0 = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.z;
  var ULong$__get_data__impl__cmi1vp = kotlin_kotlin.$_$.m1;
  var toBooleanStrictOrNull = kotlin_kotlin.$_$.qe;
  var KProperty1 = kotlin_kotlin.$_$.ad;
  var getPropertyCallableRef = kotlin_kotlin.$_$.za;
  var constructCallableReference = kotlin_kotlin.$_$.ta;
  var lazy = kotlin_kotlin.$_$.bh;
  var get_isNullable = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.f1;
  var get_isInline = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.e1;
  var get_annotations = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.d1;
  var Encoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.q1;
  var CompositeEncoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.o1;
  var captureStack = kotlin_kotlin.$_$.la;
  var SerializationException = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.n2;
  var SerializationException$SerializationException_init_$Init$ = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.p;
  var defineProp = kotlin_kotlin.$_$.ua;
  var isLetter = kotlin_kotlin.$_$.td;
  var Char = kotlin_kotlin.$_$.qf;
  var last = kotlin_kotlin.$_$.ae;
  var toString_1 = kotlin_kotlin.$_$.o;
  var charCodeAt = kotlin_kotlin.$_$.oa;
  var isUpperCase = kotlin_kotlin.$_$.wd;
  var fromInt = kotlin_kotlin.$_$.w9;
  var UInt$__init__impl__unqkj9 = kotlin_kotlin.$_$.c1;
  var UInt$toString_impl_7thbfb = kotlin_kotlin.$_$.e1;
  var ULong$__init__impl__fjierw = kotlin_kotlin.$_$.l1;
  var ULong$toString_impl_7aquc2 = kotlin_kotlin.$_$.n1;
  var UByte$__init__impl__jlrdug = kotlin_kotlin.$_$.t;
  var UByte$toString_impl_38hv9i = kotlin_kotlin.$_$.v;
  var UShort$__init__impl__7pn4oy = kotlin_kotlin.$_$.u1;
  var UShort$toString_impl_f4m4f0 = kotlin_kotlin.$_$.w1;
  var ElementMarker = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.s1;
  var charSequenceSubSequence = kotlin_kotlin.$_$.ra;
  var coerceAtLeast = kotlin_kotlin.$_$.kc;
  var coerceAtMost = kotlin_kotlin.$_$.lc;
  var StringBuilder$StringBuilder_init_$Create$_0 = kotlin_kotlin.$_$.c4;
  var isBlank = kotlin_kotlin.$_$.rd;
  var Collection = kotlin_kotlin.$_$.i5;
  var SerializationException$SerializationException_init_$Create$ = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.q;
  var toSet = kotlin_kotlin.$_$.m8;
  var jsonCachedSerialNames = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.c2;
  var StructureKind$CLASS$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.e;
  var ArrayList$ArrayList_init_$Create$ = kotlin_kotlin.$_$.i3;
  var singleOrNull = kotlin_kotlin.$_$.a8;
  var emptyMap = kotlin_kotlin.$_$.w6;
  var LinkedHashSet$LinkedHashSet_init_$Create$ = kotlin_kotlin.$_$.u3;
  var getValue = kotlin_kotlin.$_$.d7;
  var copyOf = kotlin_kotlin.$_$.q6;
  var arrayCopy = kotlin_kotlin.$_$.x5;
  var StructureKind$LIST$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.f;
  var SerialKind$CONTEXTUAL$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.c;
  var PolymorphicKind = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.a1;
  var PrimitiveKind = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.b1;
  var StructureKind$MAP$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.g;
  var SerialKind$ENUM = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.h1;
  var contextual = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.h2;
  var SerializersModuleCollector = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.i2;
  var DeepRecursiveFunction = kotlin_kotlin.$_$.tf;
  var invoke = kotlin_kotlin.$_$.wg;
  var CoroutineImpl = kotlin_kotlin.$_$.j9;
  var DeepRecursiveScope = kotlin_kotlin.$_$.uf;
  var Unit = kotlin_kotlin.$_$.og;
  var get_COROUTINE_SUSPENDED = kotlin_kotlin.$_$.r8;
  var initMetadataForLambda = kotlin_kotlin.$_$.hb;
  var initMetadataForCoroutine = kotlin_kotlin.$_$.eb;
  var enumEntries = kotlin_kotlin.$_$.l9;
  var getContextualDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.k1;
  var AbstractDecoder$static_init = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.n;
  var AbstractDecoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.l1;
  var AbstractPolymorphicSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.r1;
  var DeserializationStrategy = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.j2;
  var getKClass = kotlin_kotlin.$_$.vc;
  var findPolymorphicSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.p2;
  var substringBefore = kotlin_kotlin.$_$.me;
  var removeSuffix = kotlin_kotlin.$_$.be;
  var substringAfter = kotlin_kotlin.$_$.le;
  var contains_0 = kotlin_kotlin.$_$.gd;
  var plus = kotlin_kotlin.$_$.dh;
  var missingFieldExceptionWithNewMessage = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.d2;
  var MissingFieldException = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.l2;
  var convertToByte = kotlin_kotlin.$_$.s9;
  var convertToShort = kotlin_kotlin.$_$.u9;
  var IllegalArgumentException = kotlin_kotlin.$_$.yf;
  var isFinite = kotlin_kotlin.$_$.yg;
  var isFinite_0 = kotlin_kotlin.$_$.xg;
  var toUInt = kotlin_kotlin.$_$.cf;
  var UInt$__get_data__impl__yvdep0 = kotlin_kotlin.$_$.d1;
  var toULong = kotlin_kotlin.$_$.ef;
  var toUByte = kotlin_kotlin.$_$.bf;
  var UByte$__get_data__impl__8eji49 = kotlin_kotlin.$_$.u;
  var toUShort = kotlin_kotlin.$_$.ff;
  var UShort$__get_data__impl__lsr6bz = kotlin_kotlin.$_$.v1;
  var objectCreate = kotlin_kotlin.$_$.ac;
  var AbstractEncoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.m1;
  var StructureKind$OBJECT$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.h;
  var findPolymorphicSerializer_0 = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.q2;
  var SerializationStrategy = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.o2;
  var UInt$Companion$getInstance = kotlin_kotlin.$_$.a3;
  var serializer_1 = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.x;
  var UByte$Companion$getInstance = kotlin_kotlin.$_$.z2;
  var serializer_2 = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.y;
  var UShort$Companion$getInstance = kotlin_kotlin.$_$.c3;
  var serializer_3 = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.w;
  var setOf = kotlin_kotlin.$_$.z7;
  var Char$toInt_impl_972ymf = kotlin_kotlin.$_$.n;
  var equals_0 = kotlin_kotlin.$_$.md;
  var numberToChar = kotlin_kotlin.$_$.zb;
  var toByte = kotlin_kotlin.$_$.dc;
  var NamedValueDecoder$static_init = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.o;
  var startsWith = kotlin_kotlin.$_$.he;
  var NamedValueDecoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.w1;
  var single = kotlin_kotlin.$_$.ee;
  var toInt = kotlin_kotlin.$_$.xe;
  var toList = kotlin_kotlin.$_$.g8;
  var throwUninitializedPropertyAccessException = kotlin_kotlin.$_$.o9;
  var NamedValueEncoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.x1;
  var toNumber = kotlin_kotlin.$_$.ga;
  var last_0 = kotlin_kotlin.$_$.m7;
  var removeLast = kotlin_kotlin.$_$.w7;
  var lastIndexOf = kotlin_kotlin.$_$.zd;
  var Char$minus_impl_uffpsb = kotlin_kotlin.$_$.j;
  var multiply = kotlin_kotlin.$_$.z9;
  var add = kotlin_kotlin.$_$.r9;
  var subtract = kotlin_kotlin.$_$.fa;
  var numberToLong = kotlin_kotlin.$_$.ba;
  var negate = kotlin_kotlin.$_$.aa;
  var charArray = kotlin_kotlin.$_$.na;
  var indexOf = kotlin_kotlin.$_$.pd;
  var indexOf_0 = kotlin_kotlin.$_$.qd;
  var substring = kotlin_kotlin.$_$.oe;
  var HashMap$HashMap_init_$Create$ = kotlin_kotlin.$_$.k3;
  //endregion
  //region block: pre-declaration
  initMetadataForClass(Json, 'Json');
  initMetadataForObject(Json$Default, 'Default', VOID, Json);
  initMetadataForClass(JsonBuilder, 'JsonBuilder');
  initMetadataForClass(JsonImpl, 'JsonImpl', VOID, Json);
  initMetadataForClass(JsonClassDiscriminator, 'JsonClassDiscriminator');
  initMetadataForClass(JsonIgnoreUnknownKeys, 'JsonIgnoreUnknownKeys');
  initMetadataForClass(JsonNames, 'JsonNames');
  initMetadataForClass(JsonConfiguration, 'JsonConfiguration');
  initMetadataForClass(ClassDiscriminatorMode, 'ClassDiscriminatorMode', VOID, Enum);
  initMetadataForInterface(JsonDecoder, 'JsonDecoder', VOID, VOID, [Decoder, CompositeDecoder]);
  initMetadataForCompanion(JsonElement$Companion);
  initMetadataForClass(JsonElement, 'JsonElement', VOID, VOID, VOID, VOID, VOID, {0: JsonElementSerializer$getInstance});
  initMetadataForCompanion(JsonPrimitive$Companion);
  initMetadataForClass(JsonPrimitive, 'JsonPrimitive', VOID, JsonElement, VOID, VOID, VOID, {0: JsonPrimitiveSerializer$getInstance});
  initMetadataForObject(JsonNull, 'JsonNull', VOID, JsonPrimitive, [SerializerFactory], VOID, VOID, {0: JsonNullSerializer$getInstance});
  initMetadataForCompanion(JsonObject$Companion);
  initMetadataForClass(JsonObject, 'JsonObject', VOID, JsonElement, [KtMap], VOID, VOID, {0: JsonObjectSerializer$getInstance});
  initMetadataForCompanion(JsonArray$Companion);
  initMetadataForClass(JsonArray, 'JsonArray', VOID, JsonElement, [KtList], VOID, VOID, {0: JsonArraySerializer$getInstance});
  initMetadataForClass(JsonLiteral, 'JsonLiteral', VOID, JsonPrimitive);
  initMetadataForClass(JsonObjectBuilder, 'JsonObjectBuilder');
  initMetadataForObject(JsonElementSerializer, 'JsonElementSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(JsonPrimitiveSerializer, 'JsonPrimitiveSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(JsonNullSerializer, 'JsonNullSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(JsonObjectSerializer$JsonObjectDescriptor, 'JsonObjectDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForObject(JsonObjectSerializer, 'JsonObjectSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(JsonArraySerializer$JsonArrayDescriptor, 'JsonArrayDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForObject(JsonArraySerializer, 'JsonArraySerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(JsonLiteralSerializer, 'JsonLiteralSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(defer$1, VOID, VOID, VOID, [SerialDescriptor]);
  initMetadataForInterface(JsonEncoder, 'JsonEncoder', VOID, VOID, [Encoder, CompositeEncoder]);
  initMetadataForClass(JsonException, 'JsonException', VOID, SerializationException);
  initMetadataForClass(JsonDecodingException, 'JsonDecodingException', VOID, JsonException);
  initMetadataForClass(JsonEncodingException, 'JsonEncodingException', VOID, JsonException);
  initMetadataForInterface(JsonNamingStrategy, 'JsonNamingStrategy');
  initMetadataForClass(JsonNamingStrategy$Builtins$SnakeCase$1, VOID, VOID, VOID, [JsonNamingStrategy]);
  initMetadataForClass(JsonNamingStrategy$Builtins$KebabCase$1, VOID, VOID, VOID, [JsonNamingStrategy]);
  initMetadataForObject(JsonNamingStrategy$Builtins, 'Builtins');
  initMetadataForClass(Composer, 'Composer');
  initMetadataForClass(ComposerForUnsignedNumbers, 'ComposerForUnsignedNumbers', VOID, Composer);
  initMetadataForClass(ComposerForUnquotedLiterals, 'ComposerForUnquotedLiterals', VOID, Composer);
  initMetadataForClass(ComposerWithPrettyPrint, 'ComposerWithPrettyPrint', VOID, Composer);
  initMetadataForClass(JsonElementMarker, 'JsonElementMarker');
  initMetadataForObject(JsonPath$Tombstone, 'Tombstone');
  initMetadataForObject(JsonPath$RedactedKey, 'RedactedKey');
  initMetadataForClass(JsonPath, 'JsonPath');
  initMetadataForClass(JsonSerializersModuleValidator, 'JsonSerializersModuleValidator', VOID, VOID, [SerializersModuleCollector]);
  initMetadataForLambda(JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForCoroutine(JsonTreeReader$$readObjectCOROUTINE$, CoroutineImpl);
  initMetadataForClass(JsonTreeReader, 'JsonTreeReader', VOID, VOID, VOID, [1]);
  initMetadataForClass(LexerMode, 'LexerMode', VOID, Enum);
  initMetadataForInterface(PolymorphicJsonDecoder, 'PolymorphicJsonDecoder', VOID, VOID, [JsonDecoder]);
  initMetadataForClass(DescriptorSchemaCache$Key, 'Key', DescriptorSchemaCache$Key);
  initMetadataForClass(DescriptorSchemaCache, 'DescriptorSchemaCache', DescriptorSchemaCache);
  initMetadataForClass(StreamingJsonDecoder$DiscriminatorHolder, 'DiscriminatorHolder');
  initMetadataForClass(StreamingJsonDecoder, 'StreamingJsonDecoder', VOID, AbstractDecoder, [PolymorphicJsonDecoder]);
  initMetadataForClass(JsonDecoderForUnsignedTypes, 'JsonDecoderForUnsignedTypes', VOID, AbstractDecoder);
  initMetadataForClass(StreamingJsonEncoder, 'StreamingJsonEncoder', VOID, AbstractEncoder, [JsonEncoder]);
  initMetadataForClass(AbstractJsonTreeDecoder, 'AbstractJsonTreeDecoder', VOID, NamedValueDecoder, [PolymorphicJsonDecoder]);
  initMetadataForClass(JsonTreeDecoder, 'JsonTreeDecoder', VOID, AbstractJsonTreeDecoder);
  initMetadataForClass(JsonTreeListDecoder, 'JsonTreeListDecoder', VOID, AbstractJsonTreeDecoder);
  initMetadataForClass(JsonPrimitiveDecoder, 'JsonPrimitiveDecoder', VOID, AbstractJsonTreeDecoder);
  initMetadataForClass(JsonTreeMapDecoder, 'JsonTreeMapDecoder', VOID, JsonTreeDecoder);
  initMetadataForClass(AbstractJsonTreeEncoder, 'AbstractJsonTreeEncoder', VOID, NamedValueEncoder, [JsonEncoder]);
  initMetadataForClass(JsonTreeEncoder, 'JsonTreeEncoder', VOID, AbstractJsonTreeEncoder);
  initMetadataForClass(AbstractJsonTreeEncoder$inlineUnsignedNumberEncoder$1, VOID, VOID, AbstractEncoder);
  initMetadataForClass(AbstractJsonTreeEncoder$inlineUnquotedLiteralEncoder$1, VOID, VOID, AbstractEncoder);
  initMetadataForClass(JsonPrimitiveEncoder, 'JsonPrimitiveEncoder', VOID, AbstractJsonTreeEncoder);
  initMetadataForClass(JsonTreeListEncoder, 'JsonTreeListEncoder', VOID, AbstractJsonTreeEncoder);
  initMetadataForClass(JsonTreeMapEncoder, 'JsonTreeMapEncoder', VOID, JsonTreeEncoder);
  initMetadataForClass(AbstractJsonLexer, 'AbstractJsonLexer');
  initMetadataForObject(CharMappings, 'CharMappings');
  initMetadataForClass(StringJsonLexer, 'StringJsonLexer', VOID, AbstractJsonLexer);
  initMetadataForClass(StringJsonLexerWithComments, 'StringJsonLexerWithComments', VOID, StringJsonLexer);
  initMetadataForClass(StringJsonWriter, 'StringJsonWriter', StringJsonWriter);
  //endregion
  var Json$Default$instance;
  function Json$Default$getInstance() {
    Json$static_init();
    return Json$Default$instance;
  }
  var Json$static_init_state;
  function Json$static_init() {
    var state = Json$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Json);
    }
    Json$static_init_state = 0;
    try {
      if (Json$Default$instance == null)
        new Json$Default();
    } catch ($p) {
      var reason = $p;
      Json$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function Json$Default() {
    Json$Default$instance = this;
    Json.call(this, new JsonConfiguration(), EmptySerializersModule());
  }
  function Json(configuration, serializersModule) {
    Json$Default$getInstance();
    Json$static_init();
    this.z18_1 = configuration;
    this.a19_1 = serializersModule;
    this.b19_1 = new DescriptorSchemaCache();
  }
  protoOf(Json).ur = function () {
    return this.a19_1;
  };
  protoOf(Json).c19 = function (serializer, value) {
    var result = new StringJsonWriter();
    try {
      encodeByWriter(this, result, serializer, value);
      return result.toString();
    }finally {
      result.i19();
    }
  };
  protoOf(Json).d19 = function (deserializer, string) {
    var lexer = StringJsonLexer_0(this, string);
    var input = new StreamingJsonDecoder(this, LexerMode$OBJ$getInstance(), lexer, deserializer.do(), null);
    var result = input.er(deserializer);
    lexer.w19();
    return result;
  };
  protoOf(Json).e19 = function (serializer, value) {
    return writeJson(this, value, serializer);
  };
  protoOf(Json).f19 = function (deserializer, element) {
    return readJson(this, element, deserializer);
  };
  protoOf(Json).g19 = function (string) {
    return this.d19(JsonElementSerializer$getInstance(), string);
  };
  function Json_0(from, builderAction) {
    from = from === VOID ? Json$Default$getInstance() : from;
    var builder = new JsonBuilder(from);
    builderAction(builder);
    var conf = builder.r1a();
    return new JsonImpl(conf, builder.o1a_1);
  }
  function JsonBuilder(json) {
    this.x19_1 = json.z18_1.s1a_1;
    this.y19_1 = json.z18_1.x1a_1;
    this.z19_1 = json.z18_1.t1a_1;
    this.a1a_1 = json.z18_1.u1a_1;
    this.b1a_1 = json.z18_1.w1a_1;
    this.c1a_1 = json.z18_1.y1a_1;
    this.d1a_1 = json.z18_1.z1a_1;
    this.e1a_1 = json.z18_1.b1b_1;
    this.f1a_1 = json.z18_1.i1b_1;
    this.g1a_1 = json.z18_1.d1b_1;
    this.h1a_1 = json.z18_1.e1b_1;
    this.i1a_1 = json.z18_1.f1b_1;
    this.j1a_1 = json.z18_1.g1b_1;
    this.k1a_1 = json.z18_1.h1b_1;
    this.l1a_1 = json.z18_1.c1b_1;
    this.m1a_1 = json.z18_1.v1a_1;
    this.n1a_1 = json.z18_1.a1b_1;
    this.o1a_1 = json.ur();
    this.p1a_1 = json.z18_1.j1b_1;
    this.q1a_1 = json.z18_1.k1b_1;
  }
  protoOf(JsonBuilder).r1a = function () {
    if (this.n1a_1) {
      // Inline function 'kotlin.require' call
      if (!(this.e1a_1 === 'type')) {
        var message = 'Class discriminator should not be specified when array polymorphism is specified';
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
      }
      // Inline function 'kotlin.require' call
      if (!this.f1a_1.equals(ClassDiscriminatorMode$POLYMORPHIC$getInstance())) {
        var message_0 = 'useArrayPolymorphism option can only be used if classDiscriminatorMode in a default POLYMORPHIC state.';
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_0));
      }
    }
    if (!this.b1a_1) {
      // Inline function 'kotlin.require' call
      if (!(this.c1a_1 === '    ')) {
        var message_1 = 'Indent should not be specified when default printing mode is used';
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_1));
      }
    } else if (!(this.c1a_1 === '    ')) {
      var tmp0 = this.c1a_1;
      var tmp$ret$6;
      $l$block: {
        // Inline function 'kotlin.text.all' call
        var inductionVariable = 0;
        while (inductionVariable < charSequenceLength(tmp0)) {
          var element = charSequenceGet(tmp0, inductionVariable);
          inductionVariable = inductionVariable + 1 | 0;
          if (!(element === Char$__init__impl__fq95zl(32) || element === Char$__init__impl__fq95zl(9) || element === Char$__init__impl__fq95zl(13) || element === Char$__init__impl__fq95zl(10))) {
            tmp$ret$6 = false;
            break $l$block;
          }
        }
        tmp$ret$6 = true;
      }
      var allWhitespaces = tmp$ret$6;
      // Inline function 'kotlin.require' call
      if (!allWhitespaces) {
        var message_2 = 'Only whitespace, tab, newline and carriage return are allowed as pretty print symbols. Had ' + this.c1a_1;
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_2));
      }
    }
    return new JsonConfiguration(this.x19_1, this.z19_1, this.a1a_1, this.m1a_1, this.b1a_1, this.y19_1, this.c1a_1, this.d1a_1, this.n1a_1, this.e1a_1, this.l1a_1, this.g1a_1, this.h1a_1, this.i1a_1, this.j1a_1, this.k1a_1, this.f1a_1, this.p1a_1, this.q1a_1);
  };
  var JsonImpl$static_init_state;
  function JsonImpl$static_init() {
    var state = JsonImpl$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(JsonImpl);
    }
    JsonImpl$static_init_state = 0;
    try {
      Json$static_init();
    } catch ($p) {
      var reason = $p;
      JsonImpl$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function JsonImpl$validateConfiguration($this) {
    if (equals($this.ur(), EmptySerializersModule()))
      return Unit$instance;
    var collector = new JsonSerializersModuleValidator($this.z18_1);
    $this.ur().v17(collector);
  }
  function JsonImpl(configuration, module_0) {
    JsonImpl$static_init();
    Json.call(this, configuration, module_0);
    JsonImpl$validateConfiguration(this);
  }
  function JsonClassDiscriminator() {
  }
  function JsonIgnoreUnknownKeys() {
  }
  function JsonNames() {
  }
  function JsonConfiguration(encodeDefaults, ignoreUnknownKeys, isLenient, allowStructuredMapKeys, prettyPrint, explicitNulls, prettyPrintIndent, coerceInputValues, useArrayPolymorphism, classDiscriminator, allowSpecialFloatingPointValues, useAlternativeNames, namingStrategy, decodeEnumsCaseInsensitive, allowTrailingComma, allowComments, classDiscriminatorMode, exceptionsWithDebugInfo, maxNestingDepth) {
    encodeDefaults = encodeDefaults === VOID ? false : encodeDefaults;
    ignoreUnknownKeys = ignoreUnknownKeys === VOID ? false : ignoreUnknownKeys;
    isLenient = isLenient === VOID ? false : isLenient;
    allowStructuredMapKeys = allowStructuredMapKeys === VOID ? false : allowStructuredMapKeys;
    prettyPrint = prettyPrint === VOID ? false : prettyPrint;
    explicitNulls = explicitNulls === VOID ? true : explicitNulls;
    prettyPrintIndent = prettyPrintIndent === VOID ? '    ' : prettyPrintIndent;
    coerceInputValues = coerceInputValues === VOID ? false : coerceInputValues;
    useArrayPolymorphism = useArrayPolymorphism === VOID ? false : useArrayPolymorphism;
    classDiscriminator = classDiscriminator === VOID ? 'type' : classDiscriminator;
    allowSpecialFloatingPointValues = allowSpecialFloatingPointValues === VOID ? false : allowSpecialFloatingPointValues;
    useAlternativeNames = useAlternativeNames === VOID ? true : useAlternativeNames;
    namingStrategy = namingStrategy === VOID ? null : namingStrategy;
    decodeEnumsCaseInsensitive = decodeEnumsCaseInsensitive === VOID ? false : decodeEnumsCaseInsensitive;
    allowTrailingComma = allowTrailingComma === VOID ? false : allowTrailingComma;
    allowComments = allowComments === VOID ? false : allowComments;
    classDiscriminatorMode = classDiscriminatorMode === VOID ? ClassDiscriminatorMode$POLYMORPHIC$getInstance() : classDiscriminatorMode;
    exceptionsWithDebugInfo = exceptionsWithDebugInfo === VOID ? true : exceptionsWithDebugInfo;
    maxNestingDepth = maxNestingDepth === VOID ? 400 : maxNestingDepth;
    this.s1a_1 = encodeDefaults;
    this.t1a_1 = ignoreUnknownKeys;
    this.u1a_1 = isLenient;
    this.v1a_1 = allowStructuredMapKeys;
    this.w1a_1 = prettyPrint;
    this.x1a_1 = explicitNulls;
    this.y1a_1 = prettyPrintIndent;
    this.z1a_1 = coerceInputValues;
    this.a1b_1 = useArrayPolymorphism;
    this.b1b_1 = classDiscriminator;
    this.c1b_1 = allowSpecialFloatingPointValues;
    this.d1b_1 = useAlternativeNames;
    this.e1b_1 = namingStrategy;
    this.f1b_1 = decodeEnumsCaseInsensitive;
    this.g1b_1 = allowTrailingComma;
    this.h1b_1 = allowComments;
    this.i1b_1 = classDiscriminatorMode;
    this.j1b_1 = exceptionsWithDebugInfo;
    this.k1b_1 = maxNestingDepth;
  }
  protoOf(JsonConfiguration).toString = function () {
    return 'JsonConfiguration(encodeDefaults=' + this.s1a_1 + ', ignoreUnknownKeys=' + this.t1a_1 + ', isLenient=' + this.u1a_1 + ', ' + ('allowStructuredMapKeys=' + this.v1a_1 + ', prettyPrint=' + this.w1a_1 + ', explicitNulls=' + this.x1a_1 + ', ') + ("prettyPrintIndent='" + this.y1a_1 + "', coerceInputValues=" + this.z1a_1 + ', useArrayPolymorphism=' + this.a1b_1 + ', ') + ("classDiscriminator='" + this.b1b_1 + "', allowSpecialFloatingPointValues=" + this.c1b_1 + ', ') + ('useAlternativeNames=' + this.d1b_1 + ', namingStrategy=' + toString_0(this.e1b_1) + ', decodeEnumsCaseInsensitive=' + this.f1b_1 + ', ') + ('allowTrailingComma=' + this.g1b_1 + ', allowComments=' + this.h1b_1 + ', classDiscriminatorMode=' + this.i1b_1.toString() + ', ') + ('exceptionsWithDebugInfo=' + this.j1b_1 + ', maxNestingDepth=' + this.k1b_1 + ')');
  };
  var ClassDiscriminatorMode$static_init_state;
  function ClassDiscriminatorMode$static_init() {
    var state = ClassDiscriminatorMode$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ClassDiscriminatorMode);
    }
    ClassDiscriminatorMode$static_init_state = 0;
    try {
      ClassDiscriminatorMode$NONE$instance = new ClassDiscriminatorMode('NONE', 0);
      ClassDiscriminatorMode$ALL_JSON_OBJECTS$instance = new ClassDiscriminatorMode('ALL_JSON_OBJECTS', 1);
      ClassDiscriminatorMode$POLYMORPHIC$instance = new ClassDiscriminatorMode('POLYMORPHIC', 2);
    } catch ($p) {
      var reason = $p;
      ClassDiscriminatorMode$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var ClassDiscriminatorMode$NONE$instance;
  var ClassDiscriminatorMode$ALL_JSON_OBJECTS$instance;
  var ClassDiscriminatorMode$POLYMORPHIC$instance;
  function ClassDiscriminatorMode$NONE$getInstance() {
    ClassDiscriminatorMode$static_init();
    return ClassDiscriminatorMode$NONE$instance;
  }
  function ClassDiscriminatorMode$ALL_JSON_OBJECTS$getInstance() {
    ClassDiscriminatorMode$static_init();
    return ClassDiscriminatorMode$ALL_JSON_OBJECTS$instance;
  }
  function ClassDiscriminatorMode$POLYMORPHIC$getInstance() {
    ClassDiscriminatorMode$static_init();
    return ClassDiscriminatorMode$POLYMORPHIC$instance;
  }
  function ClassDiscriminatorMode(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function JsonDecoder() {
  }
  function get_jsonUnquotedLiteralDescriptor() {
    _init_properties_JsonElement_kt__7cbdc2();
    return jsonUnquotedLiteralDescriptor;
  }
  var jsonUnquotedLiteralDescriptor;
  var JsonElement$Companion$instance;
  function JsonElement$Companion() {
  }
  function JsonElement() {
  }
  var JsonPrimitive$Companion$instance;
  function JsonPrimitive$Companion() {
  }
  function JsonPrimitive() {
    JsonElement.call(this);
  }
  protoOf(JsonPrimitive).toString = function () {
    return this.p1b();
  };
  protoOf(JsonPrimitive).n1b = function (builder) {
    builder.q(this.p1b());
  };
  function JsonPrimitive_0(value) {
    _init_properties_JsonElement_kt__7cbdc2();
    if (value == null)
      return JsonNull$getInstance();
    return new JsonLiteral(value, false);
  }
  var JsonNull$instance;
  function JsonNull$getInstance() {
    if (JsonNull$instance == null)
      new JsonNull();
    return JsonNull$instance;
  }
  function JsonNull() {
    JsonNull$instance = this;
    JsonPrimitive.call(this);
    this.q1b_1 = 'null';
  }
  protoOf(JsonNull).o1b = function () {
    return false;
  };
  protoOf(JsonNull).p1b = function () {
    return this.q1b_1;
  };
  protoOf(JsonNull).r1b = function () {
    return JsonNullSerializer$getInstance();
  };
  protoOf(JsonNull).oz = function (typeParamsSerializers) {
    return this.r1b();
  };
  var JsonObject$Companion$instance;
  function JsonObject$Companion() {
  }
  function JsonObject(content) {
    JsonElement.call(this);
    this.s1b_1 = content;
  }
  protoOf(JsonObject).equals = function (other) {
    return equals(this.s1b_1, other);
  };
  protoOf(JsonObject).hashCode = function () {
    return hashCode(this.s1b_1);
  };
  protoOf(JsonObject).toString = function () {
    // Inline function 'kotlin.text.buildString' call
    var capacity = imul(this.s1b_1.e1(), 6);
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$(capacity);
    this.n1b(this_0);
    return this_0.toString();
  };
  protoOf(JsonObject).n1b = function (builder) {
    builder.s(Char$__init__impl__fq95zl(123));
    var first = true;
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s = this.s1b_1.l1().t();
    while (_iterator__ex2g4s.u()) {
      var _destruct__k2r9zo = _iterator__ex2g4s.v();
      // Inline function 'kotlin.collections.component1' call
      var key = _destruct__k2r9zo.m1();
      // Inline function 'kotlin.collections.component2' call
      var value = _destruct__k2r9zo.n1();
      if (!first) {
        builder.s(Char$__init__impl__fq95zl(44));
      }
      first = false;
      printQuoted(builder, key);
      builder.s(Char$__init__impl__fq95zl(58));
      value.n1b(builder);
    }
    builder.s(Char$__init__impl__fq95zl(125));
  };
  protoOf(JsonObject).r = function () {
    return this.s1b_1.r();
  };
  protoOf(JsonObject).t1b = function (key) {
    return this.s1b_1.l2(key);
  };
  protoOf(JsonObject).l2 = function (key) {
    if (!(!(key == null) && typeof key === 'string'))
      return false;
    var tmp = ensureNotNull(key);
    return this.t1b(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(JsonObject).u1b = function (key) {
    return this.s1b_1.n2(key);
  };
  protoOf(JsonObject).n2 = function (key) {
    if (!(!(key == null) && typeof key === 'string'))
      return null;
    var tmp = ensureNotNull(key);
    return this.u1b(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(JsonObject).e1 = function () {
    return this.s1b_1.e1();
  };
  protoOf(JsonObject).o2 = function () {
    return this.s1b_1.o2();
  };
  protoOf(JsonObject).p2 = function () {
    return this.s1b_1.p2();
  };
  protoOf(JsonObject).l1 = function () {
    return this.s1b_1.l1();
  };
  function get_jsonObject(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    var tmp0_elvis_lhs = _this__u8e3s4 instanceof JsonObject ? _this__u8e3s4 : null;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      error(_this__u8e3s4, 'JsonObject');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function get_jsonPrimitive(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    var tmp0_elvis_lhs = _this__u8e3s4 instanceof JsonPrimitive ? _this__u8e3s4 : null;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      error(_this__u8e3s4, 'JsonPrimitive');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function get_intOrNull(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    // Inline function 'kotlinx.serialization.json.exceptionToNull' call
    var tmp;
    try {
      tmp = parseLongImpl(_this__u8e3s4);
    } catch ($p) {
      var tmp_0;
      if ($p instanceof JsonDecodingException) {
        var e = $p;
        tmp_0 = null;
      } else {
        throw $p;
      }
      tmp = tmp_0;
    }
    var tmp0_elvis_lhs = tmp;
    var tmp_1;
    if (tmp0_elvis_lhs == null) {
      return null;
    } else {
      tmp_1 = tmp0_elvis_lhs;
    }
    var result = tmp_1;
    // Inline function 'kotlin.ranges.contains' call
    var this_0 = numberRangeToNumber(-2147483648, 2147483647);
    if (!contains(isInterface(this_0, ClosedRange) ? this_0 : THROW_CCE(), result))
      return null;
    return convertToInt(result);
  }
  function get_int(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    // Inline function 'kotlinx.serialization.json.exceptionToNumberFormatException' call
    var tmp;
    try {
      tmp = parseLongImpl(_this__u8e3s4);
    } catch ($p) {
      if ($p instanceof JsonDecodingException) {
        var e = $p;
        throw NumberFormatException$NumberFormatException_init_$Create$(e.e());
      } else {
        throw $p;
      }
    }
    var result = tmp;
    // Inline function 'kotlin.ranges.contains' call
    var this_0 = numberRangeToNumber(-2147483648, 2147483647);
    if (!contains(isInterface(this_0, ClosedRange) ? this_0 : THROW_CCE(), result))
      throw NumberFormatException$NumberFormatException_init_$Create$(_this__u8e3s4.p1b() + ' is not an Int');
    return convertToInt(result);
  }
  function get_longOrNull(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    // Inline function 'kotlinx.serialization.json.exceptionToNull' call
    var tmp;
    try {
      tmp = parseLongImpl(_this__u8e3s4);
    } catch ($p) {
      var tmp_0;
      if ($p instanceof JsonDecodingException) {
        var e = $p;
        tmp_0 = null;
      } else {
        throw $p;
      }
      tmp = tmp_0;
    }
    return tmp;
  }
  function get_long(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    // Inline function 'kotlinx.serialization.json.exceptionToNumberFormatException' call
    var tmp;
    try {
      tmp = parseLongImpl(_this__u8e3s4);
    } catch ($p) {
      if ($p instanceof JsonDecodingException) {
        var e = $p;
        throw NumberFormatException$NumberFormatException_init_$Create$(e.e());
      } else {
        throw $p;
      }
    }
    return tmp;
  }
  function get_floatOrNull(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    // Inline function 'kotlin.text.toFloatOrNull' call
    var this_0 = _this__u8e3s4.p1b();
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return toDoubleOrNull(this_0);
  }
  function get_float(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    // Inline function 'kotlin.text.toFloat' call
    var this_0 = _this__u8e3s4.p1b();
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return toDouble(this_0);
  }
  function get_doubleOrNull(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    return toDoubleOrNull(_this__u8e3s4.p1b());
  }
  function get_double(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    return toDouble(_this__u8e3s4.p1b());
  }
  function get_booleanOrNull(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    return toBooleanStrictOrNull_0(_this__u8e3s4.p1b());
  }
  function get_boolean(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    var tmp0_elvis_lhs = toBooleanStrictOrNull_0(_this__u8e3s4.p1b());
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw IllegalStateException$IllegalStateException_init_$Create$(_this__u8e3s4.toString() + ' does not represent a Boolean');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  var JsonArray$Companion$instance;
  function JsonArray$Companion() {
  }
  function JsonArray(content) {
    JsonElement.call(this);
    this.w1b_1 = content;
  }
  protoOf(JsonArray).equals = function (other) {
    return equals(this.w1b_1, other);
  };
  protoOf(JsonArray).hashCode = function () {
    return hashCode(this.w1b_1);
  };
  protoOf(JsonArray).toString = function () {
    // Inline function 'kotlin.text.buildString' call
    var capacity = imul(this.w1b_1.e1() + 1 | 0, 2);
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$(capacity);
    this.n1b(this_0);
    return this_0.toString();
  };
  protoOf(JsonArray).n1b = function (builder) {
    builder.s(Char$__init__impl__fq95zl(91));
    var first = true;
    var _iterator__ex2g4s = this.w1b_1.t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      if (!first) {
        builder.s(Char$__init__impl__fq95zl(44));
      }
      first = false;
      element.n1b(builder);
    }
    builder.s(Char$__init__impl__fq95zl(93));
  };
  protoOf(JsonArray).r = function () {
    return this.w1b_1.r();
  };
  protoOf(JsonArray).t = function () {
    return this.w1b_1.t();
  };
  protoOf(JsonArray).d1 = function (index) {
    return this.w1b_1.d1(index);
  };
  protoOf(JsonArray).j1 = function (index) {
    return this.w1b_1.j1(index);
  };
  protoOf(JsonArray).k2 = function (fromIndex, toIndex) {
    return this.w1b_1.k2(fromIndex, toIndex);
  };
  protoOf(JsonArray).e1 = function () {
    return this.w1b_1.e1();
  };
  function JsonLiteral(body, isString, coerceToInlineType) {
    coerceToInlineType = coerceToInlineType === VOID ? null : coerceToInlineType;
    JsonPrimitive.call(this);
    this.x1b_1 = isString;
    this.y1b_1 = coerceToInlineType;
    this.z1b_1 = toString(body);
    if (!(this.y1b_1 == null)) {
      // Inline function 'kotlin.require' call
      // Inline function 'kotlin.require' call
      if (!this.y1b_1.np()) {
        var message = 'Failed requirement.';
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
      }
    }
  }
  protoOf(JsonLiteral).o1b = function () {
    return this.x1b_1;
  };
  protoOf(JsonLiteral).p1b = function () {
    return this.z1b_1;
  };
  protoOf(JsonLiteral).toString = function () {
    var tmp;
    if (this.x1b_1) {
      // Inline function 'kotlin.text.buildString' call
      var capacity = this.z1b_1.length + 2 | 0;
      // Inline function 'kotlin.apply' call
      var this_0 = StringBuilder$StringBuilder_init_$Create$(capacity);
      printQuoted(this_0, this.z1b_1);
      tmp = this_0.toString();
    } else {
      tmp = this.z1b_1;
    }
    return tmp;
  };
  protoOf(JsonLiteral).n1b = function (builder) {
    if (this.x1b_1) {
      printQuoted(builder, this.z1b_1);
    } else {
      builder.q(this.z1b_1);
    }
  };
  protoOf(JsonLiteral).equals = function (other) {
    if (this === other)
      return true;
    if (other == null || !getKClassFromExpression(this).equals(getKClassFromExpression(other)))
      return false;
    if (!(other instanceof JsonLiteral))
      THROW_CCE();
    if (!(this.x1b_1 === other.x1b_1))
      return false;
    if (!(this.z1b_1 === other.z1b_1))
      return false;
    return true;
  };
  protoOf(JsonLiteral).hashCode = function () {
    var result = getBooleanHashCode(this.x1b_1);
    result = imul(31, result) + getStringHashCode(this.z1b_1) | 0;
    return result;
  };
  function error(_this__u8e3s4, element) {
    _init_properties_JsonElement_kt__7cbdc2();
    throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Element ' + toString(getKClassFromExpression(_this__u8e3s4)) + ' is not a ' + element);
  }
  function parseLongImpl(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    return StringJsonLexer_0(Json$Default$getInstance(), _this__u8e3s4.p1b()).a1c();
  }
  function get_contentOrNull(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    var tmp;
    if (_this__u8e3s4 instanceof JsonNull) {
      tmp = null;
    } else {
      tmp = _this__u8e3s4.p1b();
    }
    return tmp;
  }
  function JsonPrimitive_1(value) {
    _init_properties_JsonElement_kt__7cbdc2();
    if (value == null)
      return JsonNull$getInstance();
    return new JsonLiteral(value, true);
  }
  function JsonPrimitive_2(value) {
    _init_properties_JsonElement_kt__7cbdc2();
    if (value == null)
      return JsonNull$getInstance();
    return new JsonLiteral(value, false);
  }
  var properties_initialized_JsonElement_kt_abxy8s;
  function _init_properties_JsonElement_kt__7cbdc2() {
    var state = properties_initialized_JsonElement_kt_abxy8s;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_JsonElement_kt_abxy8s = 0;
    try {
      jsonUnquotedLiteralDescriptor = InlinePrimitiveDescriptor('kotlinx.serialization.json.JsonUnquotedLiteral', serializer(StringCompanionObject$instance));
    } catch ($p) {
      var reason = $p;
      properties_initialized_JsonElement_kt_abxy8s = 2;
      staticInitializationFailure(reason);
    }
  }
  function JsonObjectBuilder() {
    // Inline function 'kotlin.collections.linkedMapOf' call
    this.b1c_1 = LinkedHashMap$LinkedHashMap_init_$Create$();
  }
  protoOf(JsonObjectBuilder).c1c = function (key, element) {
    return this.b1c_1.v2(key, element);
  };
  protoOf(JsonObjectBuilder).r1a = function () {
    return new JsonObject(this.b1c_1);
  };
  function put(_this__u8e3s4, key, value) {
    return _this__u8e3s4.c1c(key, JsonPrimitive_0(value));
  }
  var JsonElementSerializer$instance;
  function JsonElementSerializer$getInstance() {
    if (JsonElementSerializer$instance == null)
      new JsonElementSerializer();
    return JsonElementSerializer$instance;
  }
  function JsonElementSerializer$JsonElementSerializer$descriptor$lambda($this$buildSerialDescriptor) {
    $this$buildSerialDescriptor.ro('JsonPrimitive', defer(JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda));
    $this$buildSerialDescriptor.ro('JsonNull', defer(JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda_0));
    $this$buildSerialDescriptor.ro('JsonLiteral', defer(JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda_1));
    $this$buildSerialDescriptor.ro('JsonObject', defer(JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda_2));
    $this$buildSerialDescriptor.ro('JsonArray', defer(JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda_3));
    return Unit$instance;
  }
  function JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda() {
    return JsonPrimitiveSerializer$getInstance().d1c_1;
  }
  function JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda_0() {
    return JsonNullSerializer$getInstance().e1c_1;
  }
  function JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda_1() {
    return JsonLiteralSerializer$getInstance().f1c_1;
  }
  function JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda_2() {
    return JsonObjectSerializer$getInstance().g1c_1;
  }
  function JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda_3() {
    return JsonArraySerializer$getInstance().h1c_1;
  }
  function JsonElementSerializer() {
    JsonElementSerializer$instance = this;
    var tmp = PolymorphicKind$SEALED$getInstance();
    this.i1c_1 = buildSerialDescriptor('kotlinx.serialization.json.JsonElement', tmp, [], JsonElementSerializer$JsonElementSerializer$descriptor$lambda);
  }
  protoOf(JsonElementSerializer).do = function () {
    return this.i1c_1;
  };
  protoOf(JsonElementSerializer).j1c = function (encoder, value) {
    verify(encoder);
    if (value instanceof JsonPrimitive) {
      encoder.xs(JsonPrimitiveSerializer$getInstance(), value);
    } else {
      if (value instanceof JsonObject) {
        encoder.xs(JsonObjectSerializer$getInstance(), value);
      } else {
        if (value instanceof JsonArray) {
          encoder.xs(JsonArraySerializer$getInstance(), value);
        } else {
          noWhenBranchMatchedException();
        }
      }
    }
  };
  protoOf(JsonElementSerializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.j1c(encoder, tmp instanceof JsonElement ? tmp : THROW_CCE());
  };
  protoOf(JsonElementSerializer).fo = function (decoder) {
    var input = asJsonDecoder(decoder);
    return input.m1b();
  };
  var JsonPrimitiveSerializer$instance;
  function JsonPrimitiveSerializer$getInstance() {
    if (JsonPrimitiveSerializer$instance == null)
      new JsonPrimitiveSerializer();
    return JsonPrimitiveSerializer$instance;
  }
  function JsonPrimitiveSerializer() {
    JsonPrimitiveSerializer$instance = this;
    this.d1c_1 = buildSerialDescriptor('kotlinx.serialization.json.JsonPrimitive', PrimitiveKind$STRING$getInstance(), []);
  }
  protoOf(JsonPrimitiveSerializer).do = function () {
    return this.d1c_1;
  };
  protoOf(JsonPrimitiveSerializer).k1c = function (encoder, value) {
    verify(encoder);
    var tmp;
    if (value instanceof JsonNull) {
      encoder.xs(JsonNullSerializer$getInstance(), JsonNull$getInstance());
      tmp = Unit$instance;
    } else {
      var tmp_0 = JsonLiteralSerializer$getInstance();
      encoder.xs(tmp_0, value instanceof JsonLiteral ? value : THROW_CCE());
      tmp = Unit$instance;
    }
    return tmp;
  };
  protoOf(JsonPrimitiveSerializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.k1c(encoder, tmp instanceof JsonPrimitive ? tmp : THROW_CCE());
  };
  protoOf(JsonPrimitiveSerializer).fo = function (decoder) {
    var jsonDecoder = asJsonDecoder(decoder);
    var result = jsonDecoder.m1b();
    if (!(result instanceof JsonPrimitive)) {
      // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
      var shortMessage = 'Unexpected JSON element, expected JsonPrimitive, had ' + toString(getKClassFromExpression(result));
      var tmp;
      if (jsonDecoder.l1b().z18_1.j1b_1) {
        var tmp$ret$3 = toString(result);
        tmp = toString(minify(tmp$ret$3));
      } else {
        tmp = null;
      }
      var inputValue = tmp;
      throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, shortMessage, null, null, inputValue), shortMessage, -1, null, inputValue, null);
    }
    return result;
  };
  var JsonNullSerializer$instance;
  function JsonNullSerializer$getInstance() {
    if (JsonNullSerializer$instance == null)
      new JsonNullSerializer();
    return JsonNullSerializer$instance;
  }
  function JsonNullSerializer() {
    JsonNullSerializer$instance = this;
    this.e1c_1 = buildSerialDescriptor('kotlinx.serialization.json.JsonNull', SerialKind$ENUM$getInstance(), []);
  }
  protoOf(JsonNullSerializer).do = function () {
    return this.e1c_1;
  };
  protoOf(JsonNullSerializer).l1c = function (encoder, value) {
    verify(encoder);
    encoder.as();
  };
  protoOf(JsonNullSerializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.l1c(encoder, tmp instanceof JsonNull ? tmp : THROW_CCE());
  };
  protoOf(JsonNullSerializer).fo = function (decoder) {
    verify_0(decoder);
    if (decoder.qq()) {
      throw decodingExceptionOf("Expected 'null' literal");
    }
    decoder.rq();
    return JsonNull$getInstance();
  };
  var JsonObjectSerializer$JsonObjectDescriptor$instance;
  function JsonObjectSerializer$JsonObjectDescriptor$getInstance() {
    if (JsonObjectSerializer$JsonObjectDescriptor$instance == null)
      new JsonObjectSerializer$JsonObjectDescriptor();
    return JsonObjectSerializer$JsonObjectDescriptor$instance;
  }
  var JsonObjectSerializer$instance;
  function JsonObjectSerializer$getInstance() {
    if (JsonObjectSerializer$instance == null)
      new JsonObjectSerializer();
    return JsonObjectSerializer$instance;
  }
  function JsonObjectSerializer$JsonObjectDescriptor() {
    JsonObjectSerializer$JsonObjectDescriptor$instance = this;
    this.m1c_1 = MapSerializer(serializer(StringCompanionObject$instance), JsonElementSerializer$getInstance()).do();
    this.n1c_1 = 'kotlinx.serialization.json.JsonObject';
  }
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).lp = function () {
    return this.n1c_1;
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).qp = function (index) {
    return this.m1c_1.qp(index);
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).rp = function (name) {
    return this.m1c_1.rp(name);
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).sp = function (index) {
    return this.m1c_1.sp(index);
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).tp = function (index) {
    return this.m1c_1.tp(index);
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).up = function (index) {
    return this.m1c_1.up(index);
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).mp = function () {
    return this.m1c_1.mp();
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).ep = function () {
    return this.m1c_1.ep();
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).np = function () {
    return this.m1c_1.np();
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).op = function () {
    return this.m1c_1.op();
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).pp = function () {
    return this.m1c_1.pp();
  };
  function JsonObjectSerializer() {
    JsonObjectSerializer$instance = this;
    this.g1c_1 = JsonObjectSerializer$JsonObjectDescriptor$getInstance();
  }
  protoOf(JsonObjectSerializer).do = function () {
    return this.g1c_1;
  };
  protoOf(JsonObjectSerializer).o1c = function (encoder, value) {
    verify(encoder);
    MapSerializer(serializer(StringCompanionObject$instance), JsonElementSerializer$getInstance()).eo(encoder, value);
  };
  protoOf(JsonObjectSerializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.o1c(encoder, tmp instanceof JsonObject ? tmp : THROW_CCE());
  };
  protoOf(JsonObjectSerializer).fo = function (decoder) {
    verify_0(decoder);
    return new JsonObject(MapSerializer(serializer(StringCompanionObject$instance), JsonElementSerializer$getInstance()).fo(decoder));
  };
  var JsonArraySerializer$JsonArrayDescriptor$instance;
  function JsonArraySerializer$JsonArrayDescriptor$getInstance() {
    if (JsonArraySerializer$JsonArrayDescriptor$instance == null)
      new JsonArraySerializer$JsonArrayDescriptor();
    return JsonArraySerializer$JsonArrayDescriptor$instance;
  }
  var JsonArraySerializer$instance;
  function JsonArraySerializer$getInstance() {
    if (JsonArraySerializer$instance == null)
      new JsonArraySerializer();
    return JsonArraySerializer$instance;
  }
  function JsonArraySerializer$JsonArrayDescriptor() {
    JsonArraySerializer$JsonArrayDescriptor$instance = this;
    this.p1c_1 = ListSerializer(JsonElementSerializer$getInstance()).do();
    this.q1c_1 = 'kotlinx.serialization.json.JsonArray';
  }
  protoOf(JsonArraySerializer$JsonArrayDescriptor).lp = function () {
    return this.q1c_1;
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).qp = function (index) {
    return this.p1c_1.qp(index);
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).rp = function (name) {
    return this.p1c_1.rp(name);
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).sp = function (index) {
    return this.p1c_1.sp(index);
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).tp = function (index) {
    return this.p1c_1.tp(index);
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).up = function (index) {
    return this.p1c_1.up(index);
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).mp = function () {
    return this.p1c_1.mp();
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).ep = function () {
    return this.p1c_1.ep();
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).np = function () {
    return this.p1c_1.np();
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).op = function () {
    return this.p1c_1.op();
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).pp = function () {
    return this.p1c_1.pp();
  };
  function JsonArraySerializer() {
    JsonArraySerializer$instance = this;
    this.h1c_1 = JsonArraySerializer$JsonArrayDescriptor$getInstance();
  }
  protoOf(JsonArraySerializer).do = function () {
    return this.h1c_1;
  };
  protoOf(JsonArraySerializer).r1c = function (encoder, value) {
    verify(encoder);
    ListSerializer(JsonElementSerializer$getInstance()).eo(encoder, value);
  };
  protoOf(JsonArraySerializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.r1c(encoder, tmp instanceof JsonArray ? tmp : THROW_CCE());
  };
  protoOf(JsonArraySerializer).fo = function (decoder) {
    verify_0(decoder);
    return new JsonArray(ListSerializer(JsonElementSerializer$getInstance()).fo(decoder));
  };
  function defer(deferred) {
    return new defer$1(deferred);
  }
  var JsonLiteralSerializer$instance;
  function JsonLiteralSerializer$getInstance() {
    if (JsonLiteralSerializer$instance == null)
      new JsonLiteralSerializer();
    return JsonLiteralSerializer$instance;
  }
  function JsonLiteralSerializer() {
    JsonLiteralSerializer$instance = this;
    this.f1c_1 = PrimitiveSerialDescriptor('kotlinx.serialization.json.JsonLiteral', PrimitiveKind$STRING$getInstance());
  }
  protoOf(JsonLiteralSerializer).do = function () {
    return this.f1c_1;
  };
  protoOf(JsonLiteralSerializer).s1c = function (encoder, value) {
    verify(encoder);
    if (value.x1b_1) {
      return encoder.js(value.z1b_1);
    }
    if (!(value.y1b_1 == null)) {
      return encoder.ls(value.y1b_1).js(value.z1b_1);
    }
    var tmp0_safe_receiver = toLongOrNull(value.z1b_1);
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return encoder.fs(tmp0_safe_receiver);
    }
    var tmp1_safe_receiver = toULongOrNull(value.z1b_1);
    var tmp = tmp1_safe_receiver;
    if ((tmp == null ? null : new ULong(tmp)) == null)
      null;
    else {
      var tmp_0 = tmp1_safe_receiver;
      // Inline function 'kotlin.let' call
      var it = (tmp_0 == null ? null : new ULong(tmp_0)).pn_1;
      var tmp_1 = encoder.ls(serializer_0(ULong$Companion$getInstance()).do());
      // Inline function 'kotlin.ULong.toLong' call
      var tmp$ret$4 = ULong$__get_data__impl__cmi1vp(it);
      tmp_1.fs(tmp$ret$4);
      return Unit$instance;
    }
    var tmp2_safe_receiver = toDoubleOrNull(value.z1b_1);
    if (tmp2_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return encoder.hs(tmp2_safe_receiver);
    }
    var tmp3_safe_receiver = toBooleanStrictOrNull(value.z1b_1);
    if (tmp3_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return encoder.bs(tmp3_safe_receiver);
    }
    encoder.js(value.z1b_1);
  };
  protoOf(JsonLiteralSerializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.s1c(encoder, tmp instanceof JsonLiteral ? tmp : THROW_CCE());
  };
  protoOf(JsonLiteralSerializer).fo = function (decoder) {
    var jsonDecoder = asJsonDecoder(decoder);
    var result = jsonDecoder.m1b();
    if (!(result instanceof JsonLiteral)) {
      // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
      var shortMessage = 'Unexpected JSON element, expected JsonLiteral, had ' + toString(getKClassFromExpression(result));
      var tmp;
      if (jsonDecoder.l1b().z18_1.j1b_1) {
        var tmp$ret$3 = toString(result);
        tmp = toString(minify(tmp$ret$3));
      } else {
        tmp = null;
      }
      var inputValue = tmp;
      throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, shortMessage, null, null, inputValue), shortMessage, -1, null, inputValue, null);
    }
    return result;
  };
  function verify(encoder) {
    asJsonEncoder(encoder);
  }
  function asJsonDecoder(_this__u8e3s4) {
    var tmp0_elvis_lhs = isInterface(_this__u8e3s4, JsonDecoder) ? _this__u8e3s4 : null;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw IllegalStateException$IllegalStateException_init_$Create$('This serializer can be used only with Json format.' + ('Expected Decoder to be JsonDecoder, got ' + toString(getKClassFromExpression(_this__u8e3s4))));
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function verify_0(decoder) {
    asJsonDecoder(decoder);
  }
  function asJsonEncoder(_this__u8e3s4) {
    var tmp0_elvis_lhs = isInterface(_this__u8e3s4, JsonEncoder) ? _this__u8e3s4 : null;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw IllegalStateException$IllegalStateException_init_$Create$('This serializer can be used only with Json format.' + ('Expected Encoder to be JsonEncoder, got ' + toString(getKClassFromExpression(_this__u8e3s4))));
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function _no_name_provided_$_get_original__fd135h($this) {
    var tmp0 = $this.t1c_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('original', 1, tmp, _no_name_provided_$defer$o$_get_original_$ref_93zap7(), null);
    return tmp0.n1();
  }
  function _no_name_provided_$defer$o$_get_original_$ref_93zap7() {
    return constructCallableReference(function (p0) {
      return _no_name_provided_$_get_original__fd135h(p0);
    }, 1, 0, 8);
  }
  function defer$1($deferred) {
    this.t1c_1 = lazy($deferred);
  }
  protoOf(defer$1).lp = function () {
    return _no_name_provided_$_get_original__fd135h(this).lp();
  };
  protoOf(defer$1).mp = function () {
    return _no_name_provided_$_get_original__fd135h(this).mp();
  };
  protoOf(defer$1).op = function () {
    return _no_name_provided_$_get_original__fd135h(this).op();
  };
  protoOf(defer$1).qp = function (index) {
    return _no_name_provided_$_get_original__fd135h(this).qp(index);
  };
  protoOf(defer$1).rp = function (name) {
    return _no_name_provided_$_get_original__fd135h(this).rp(name);
  };
  protoOf(defer$1).sp = function (index) {
    return _no_name_provided_$_get_original__fd135h(this).sp(index);
  };
  protoOf(defer$1).tp = function (index) {
    return _no_name_provided_$_get_original__fd135h(this).tp(index);
  };
  protoOf(defer$1).up = function (index) {
    return _no_name_provided_$_get_original__fd135h(this).up(index);
  };
  function JsonEncoder() {
  }
  function JsonDecodingException(fullMessage, shortMessage, offset, path, input, hint) {
    JsonException.call(this, fullMessage);
    captureStack(this, JsonDecodingException);
    this.w1c_1 = shortMessage;
    this.x1c_1 = offset;
    this.y1c_1 = path;
    this.z1c_1 = input;
    this.a1d_1 = hint;
  }
  function JsonException(message) {
    SerializationException$SerializationException_init_$Init$(message, this);
    captureStack(this, JsonException);
    this.v1b_1 = message;
    delete this.message;
  }
  protoOf(JsonException).e = function () {
    return this.v1b_1;
  };
  function JsonEncodingException(shortMessage, classSerialName, hint) {
    classSerialName = classSerialName === VOID ? null : classSerialName;
    hint = hint === VOID ? null : hint;
    JsonException.call(this, formatEncodingException(shortMessage, hint));
    captureStack(this, JsonEncodingException);
    this.c1d_1 = shortMessage;
    this.d1d_1 = classSerialName;
    this.e1d_1 = hint;
  }
  var JsonNamingStrategy$Builtins$instance;
  function JsonNamingStrategy$Builtins$getInstance() {
    JsonNamingStrategy$static_init();
    return JsonNamingStrategy$Builtins$instance;
  }
  function JsonNamingStrategy$Builtins$convertCamelCase($this, serialName, delimiter) {
    // Inline function 'kotlin.text.buildString' call
    var capacity = imul(serialName.length, 2);
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$(capacity);
    var bufferedChar = null;
    var previousUpperCharsCount = 0;
    // Inline function 'kotlin.text.forEach' call
    var inductionVariable = 0;
    while (inductionVariable < charSequenceLength(serialName)) {
      var element = charSequenceGet(serialName, inductionVariable);
      inductionVariable = inductionVariable + 1 | 0;
      if (isUpperCase(element)) {
        var tmp;
        var tmp_0;
        if (previousUpperCharsCount === 0) {
          // Inline function 'kotlin.text.isNotEmpty' call
          tmp_0 = charSequenceLength(this_0) > 0;
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp = !(last(this_0) === delimiter);
        } else {
          tmp = false;
        }
        if (tmp) {
          this_0.s(delimiter);
        }
        var tmp0_safe_receiver = bufferedChar;
        var tmp_1 = tmp0_safe_receiver;
        if ((tmp_1 == null ? null : new Char(tmp_1)) == null)
          null;
        else {
          var tmp_2 = tmp0_safe_receiver;
          // Inline function 'kotlin.let' call
          var p0 = (tmp_2 == null ? null : new Char(tmp_2)).w1_1;
          this_0.s(p0);
        }
        previousUpperCharsCount = previousUpperCharsCount + 1 | 0;
        // Inline function 'kotlin.text.lowercaseChar' call
        // Inline function 'kotlin.text.lowercase' call
        // Inline function 'kotlin.js.asDynamic' call
        // Inline function 'kotlin.js.unsafeCast' call
        var tmp$ret$9 = toString_1(element).toLowerCase();
        bufferedChar = charCodeAt(tmp$ret$9, 0);
      } else {
        var tmp_3 = bufferedChar;
        if (!((tmp_3 == null ? null : new Char(tmp_3)) == null)) {
          if (previousUpperCharsCount > 1 && isLetter(element)) {
            this_0.s(delimiter);
          }
          this_0.s(bufferedChar);
          previousUpperCharsCount = 0;
          bufferedChar = null;
        }
        this_0.s(element);
      }
    }
    var tmp_4 = bufferedChar;
    if (!((tmp_4 == null ? null : new Char(tmp_4)) == null)) {
      this_0.s(bufferedChar);
    }
    return this_0.toString();
  }
  function JsonNamingStrategy$Builtins$SnakeCase$1() {
  }
  protoOf(JsonNamingStrategy$Builtins$SnakeCase$1).f1d = function (descriptor, elementIndex, serialName) {
    return JsonNamingStrategy$Builtins$convertCamelCase(JsonNamingStrategy$Builtins$getInstance(), serialName, Char$__init__impl__fq95zl(95));
  };
  protoOf(JsonNamingStrategy$Builtins$SnakeCase$1).toString = function () {
    return 'kotlinx.serialization.json.JsonNamingStrategy.SnakeCase';
  };
  function JsonNamingStrategy$Builtins$KebabCase$1() {
  }
  protoOf(JsonNamingStrategy$Builtins$KebabCase$1).f1d = function (descriptor, elementIndex, serialName) {
    return JsonNamingStrategy$Builtins$convertCamelCase(JsonNamingStrategy$Builtins$getInstance(), serialName, Char$__init__impl__fq95zl(45));
  };
  protoOf(JsonNamingStrategy$Builtins$KebabCase$1).toString = function () {
    return 'kotlinx.serialization.json.JsonNamingStrategy.KebabCase';
  };
  var JsonNamingStrategy$static_init_state;
  function JsonNamingStrategy$static_init() {
    var state = JsonNamingStrategy$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(JsonNamingStrategy);
    }
    JsonNamingStrategy$static_init_state = 0;
    try {
      if (JsonNamingStrategy$Builtins$instance == null)
        new JsonNamingStrategy$Builtins();
    } catch ($p) {
      var reason = $p;
      JsonNamingStrategy$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function JsonNamingStrategy$Builtins() {
    JsonNamingStrategy$Builtins$instance = this;
    this.g1d_1 = new JsonNamingStrategy$Builtins$SnakeCase$1();
    this.h1d_1 = new JsonNamingStrategy$Builtins$KebabCase$1();
  }
  function JsonNamingStrategy() {
  }
  function Composer(writer) {
    this.i1d_1 = writer;
    this.j1d_1 = true;
  }
  protoOf(Composer).k1d = function () {
    this.j1d_1 = true;
  };
  protoOf(Composer).l1d = function () {
    return Unit$instance;
  };
  protoOf(Composer).m1d = function () {
    this.j1d_1 = false;
  };
  protoOf(Composer).n1d = function () {
    this.j1d_1 = false;
  };
  protoOf(Composer).o1d = function () {
    return Unit$instance;
  };
  protoOf(Composer).p1d = function (v) {
    return this.i1d_1.q1d(v);
  };
  protoOf(Composer).r1d = function (v) {
    return this.i1d_1.s1d(v);
  };
  protoOf(Composer).t1d = function (v) {
    return this.i1d_1.s1d(v.toString());
  };
  protoOf(Composer).u1d = function (v) {
    return this.i1d_1.s1d(v.toString());
  };
  protoOf(Composer).v1d = function (v) {
    return this.i1d_1.w1d(fromInt(v));
  };
  protoOf(Composer).x1d = function (v) {
    return this.i1d_1.w1d(fromInt(v));
  };
  protoOf(Composer).y1d = function (v) {
    return this.i1d_1.w1d(fromInt(v));
  };
  protoOf(Composer).z1d = function (v) {
    return this.i1d_1.w1d(v);
  };
  protoOf(Composer).a1e = function (v) {
    return this.i1d_1.s1d(v.toString());
  };
  protoOf(Composer).b1e = function (value) {
    return this.i1d_1.c1e(value);
  };
  function Composer_0(sb, json) {
    return json.z18_1.w1a_1 ? new ComposerWithPrettyPrint(sb, json) : new Composer(sb);
  }
  function ComposerForUnsignedNumbers(writer, forceQuoting) {
    Composer.call(this, writer);
    this.f1e_1 = forceQuoting;
  }
  protoOf(ComposerForUnsignedNumbers).y1d = function (v) {
    if (this.f1e_1) {
      // Inline function 'kotlin.toUInt' call
      var tmp$ret$0 = UInt$__init__impl__unqkj9(v);
      this.b1e(UInt$toString_impl_7thbfb(tmp$ret$0));
    } else {
      // Inline function 'kotlin.toUInt' call
      var tmp$ret$1 = UInt$__init__impl__unqkj9(v);
      this.r1d(UInt$toString_impl_7thbfb(tmp$ret$1));
    }
  };
  protoOf(ComposerForUnsignedNumbers).z1d = function (v) {
    if (this.f1e_1) {
      // Inline function 'kotlin.toULong' call
      var tmp$ret$0 = ULong$__init__impl__fjierw(v);
      this.b1e(ULong$toString_impl_7aquc2(tmp$ret$0));
    } else {
      // Inline function 'kotlin.toULong' call
      var tmp$ret$1 = ULong$__init__impl__fjierw(v);
      this.r1d(ULong$toString_impl_7aquc2(tmp$ret$1));
    }
  };
  protoOf(ComposerForUnsignedNumbers).v1d = function (v) {
    if (this.f1e_1) {
      // Inline function 'kotlin.toUByte' call
      var tmp$ret$0 = UByte$__init__impl__jlrdug(v);
      this.b1e(UByte$toString_impl_38hv9i(tmp$ret$0));
    } else {
      // Inline function 'kotlin.toUByte' call
      var tmp$ret$1 = UByte$__init__impl__jlrdug(v);
      this.r1d(UByte$toString_impl_38hv9i(tmp$ret$1));
    }
  };
  protoOf(ComposerForUnsignedNumbers).x1d = function (v) {
    if (this.f1e_1) {
      // Inline function 'kotlin.toUShort' call
      var tmp$ret$0 = UShort$__init__impl__7pn4oy(v);
      this.b1e(UShort$toString_impl_f4m4f0(tmp$ret$0));
    } else {
      // Inline function 'kotlin.toUShort' call
      var tmp$ret$1 = UShort$__init__impl__7pn4oy(v);
      this.r1d(UShort$toString_impl_f4m4f0(tmp$ret$1));
    }
  };
  function ComposerForUnquotedLiterals(writer, forceQuoting) {
    Composer.call(this, writer);
    this.i1e_1 = forceQuoting;
  }
  protoOf(ComposerForUnquotedLiterals).b1e = function (value) {
    if (this.i1e_1) {
      protoOf(Composer).b1e.call(this, value);
    } else {
      protoOf(Composer).r1d.call(this, value);
    }
  };
  function ComposerWithPrettyPrint(writer, json) {
    Composer.call(this, writer);
    this.l1e_1 = json;
    this.m1e_1 = 0;
  }
  protoOf(ComposerWithPrettyPrint).k1d = function () {
    this.j1d_1 = true;
    this.m1e_1 = this.m1e_1 + 1 | 0;
  };
  protoOf(ComposerWithPrettyPrint).l1d = function () {
    this.m1e_1 = this.m1e_1 - 1 | 0;
  };
  protoOf(ComposerWithPrettyPrint).m1d = function () {
    this.j1d_1 = false;
    this.r1d('\n');
    // Inline function 'kotlin.repeat' call
    var times = this.m1e_1;
    var inductionVariable = 0;
    if (inductionVariable < times)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        this.r1d(this.l1e_1.z18_1.y1a_1);
      }
       while (inductionVariable < times);
  };
  protoOf(ComposerWithPrettyPrint).n1d = function () {
    if (this.j1d_1)
      this.j1d_1 = false;
    else {
      this.m1d();
    }
  };
  protoOf(ComposerWithPrettyPrint).o1d = function () {
    this.p1d(Char$__init__impl__fq95zl(32));
  };
  function JsonElementMarker$readIfAbsent($this, descriptor, index) {
    $this.o1e_1 = (!descriptor.up(index) && descriptor.tp(index).ep());
    return $this.o1e_1;
  }
  function JsonElementMarker$JsonElementMarker$readIfAbsent$ref(p0) {
    return constructCallableReference(function (p0_0, p1) {
      var tmp0 = p0;
      return JsonElementMarker$readIfAbsent(tmp0, p0_0, p1);
    }, 2, 0, 9, 'readIfAbsent', [p0]);
  }
  function JsonElementMarker(descriptor) {
    this.n1e_1 = new ElementMarker(descriptor, JsonElementMarker$JsonElementMarker$readIfAbsent$ref(this));
    this.o1e_1 = false;
  }
  protoOf(JsonElementMarker).p1e = function (index) {
    this.n1e_1.gx(index);
  };
  protoOf(JsonElementMarker).q1e = function () {
    return this.n1e_1.hx();
  };
  function minify(_this__u8e3s4, offset) {
    offset = offset === VOID ? -1 : offset;
    if (charSequenceLength(_this__u8e3s4) < 200)
      return _this__u8e3s4;
    if (offset === -1) {
      var start = charSequenceLength(_this__u8e3s4) - 60 | 0;
      if (start <= 0)
        return _this__u8e3s4;
      // Inline function 'kotlin.text.substring' call
      var endIndex = charSequenceLength(_this__u8e3s4);
      return '.....' + toString(charSequenceSubSequence(_this__u8e3s4, start, endIndex));
    }
    var start_0 = offset - 30 | 0;
    var end = offset + 30 | 0;
    var prefix = start_0 <= 0 ? '' : '.....';
    var suffix = end >= charSequenceLength(_this__u8e3s4) ? '' : '.....';
    var tmp2 = coerceAtLeast(start_0, 0);
    // Inline function 'kotlin.text.substring' call
    var endIndex_0 = coerceAtMost(end, charSequenceLength(_this__u8e3s4));
    return prefix + toString(charSequenceSubSequence(_this__u8e3s4, tmp2, endIndex_0)) + suffix;
  }
  function access$formatDecodingException$tJsonExceptionsKt(offset, shortMessage, path, hint, input) {
    return formatDecodingException(offset, shortMessage, path, hint, input);
  }
  function decodingExceptionOf(shortMessage, hint) {
    hint = hint === VOID ? null : hint;
    return new JsonDecodingException(formatDecodingException(-1, shortMessage, null, hint, null), shortMessage, -1, null, null, hint);
  }
  function formatDecodingException(offset, shortMessage, path, hint, input) {
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$_0();
    if (offset >= 0) {
      this_0.q('Unexpected JSON token at offset ' + offset + ': ');
    }
    this_0.q(shortMessage);
    // Inline function 'kotlin.text.isNullOrBlank' call
    if (!(path == null || isBlank(path))) {
      this_0.q(' at path: ');
      this_0.q(path);
    }
    // Inline function 'kotlin.text.isNullOrBlank' call
    if (!(hint == null || isBlank(hint))) {
      this_0.q('\n' + hint);
    }
    if (!(input == null)) {
      this_0.q('\nJSON input: ');
      this_0.q(input);
    }
    return this_0.toString();
  }
  function invalidTrailingComma(_this__u8e3s4, entity) {
    entity = entity === VOID ? 'object' : entity;
    _this__u8e3s4.r1e('Trailing comma before the end of JSON ' + entity, _this__u8e3s4.s19_1 - 1 | 0, "Trailing commas are non-complaint JSON and not allowed by default. Use 'allowTrailingComma = true' in 'Json {}' builder to support them.");
  }
  function throwInvalidFloatingPointDecoded(_this__u8e3s4, result) {
    _this__u8e3s4.s1e(nonFiniteFpMessage(result, null), VOID, "It is possible to deserialize them using 'JsonBuilder.allowSpecialFloatingPointValues = true'");
  }
  function InvalidFloatingPointEncoded(value, key) {
    key = key === VOID ? null : key;
    return new JsonEncodingException(nonFiniteFpMessage(value, key), VOID, "It is possible to deserialize them using 'JsonBuilder.allowSpecialFloatingPointValues = true'");
  }
  function InvalidKeyKindException(keyDescriptor) {
    return new JsonEncodingException("Value of type '" + keyDescriptor.lp() + "' can't be used in JSON as a key in the map. " + ("It should have either primitive or enum kind, but its kind is '" + keyDescriptor.mp().toString() + "'"), keyDescriptor.lp(), "Use 'allowStructuredMapKeys = true' in 'Json {}' builder to convert such maps to [key1, value1, key2, value2,...] arrays.");
  }
  function access$nonFiniteFpMessage$tJsonExceptionsKt(value, key) {
    return nonFiniteFpMessage(value, key);
  }
  function decodingExceptionOf_0(_this__u8e3s4, shortMessage, offset, path, hint, input) {
    // Inline function 'kotlinx.serialization.json.internal.ifDebugInput' call
    var tmp;
    if (_this__u8e3s4.r19_1.j1b_1) {
      tmp = toString(minify(input, offset));
    } else {
      tmp = null;
    }
    var inputValue = tmp;
    return new JsonDecodingException(formatDecodingException(offset, shortMessage, path, hint, inputValue), shortMessage, offset, path, inputValue, hint);
  }
  function formatEncodingException(shortMessage, hint) {
    var tmp;
    // Inline function 'kotlin.text.isNullOrBlank' call
    if (hint == null || isBlank(hint)) {
      tmp = '';
    } else {
      tmp = '\n' + hint;
    }
    return shortMessage + tmp;
  }
  function nonFiniteFpMessage(value, key) {
    return 'Unexpected special floating-point value ' + toString(value) + (!(key == null) ? ' with key ' + key + '. ' : '. ') + 'By default, ' + 'non-finite floating point values are prohibited because they do not conform JSON specification.';
  }
  function get_JsonDeserializationNamesKey() {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    return JsonDeserializationNamesKey;
  }
  var JsonDeserializationNamesKey;
  function get_JsonSerializationNamesKey() {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    return JsonSerializationNamesKey;
  }
  var JsonSerializationNamesKey;
  function ignoreUnknownKeys(_this__u8e3s4, json) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var tmp;
    if (json.z18_1.t1a_1) {
      tmp = true;
    } else {
      var tmp0 = _this__u8e3s4.pp();
      var tmp$ret$0;
      $l$block_0: {
        // Inline function 'kotlin.collections.any' call
        var tmp_0;
        if (isInterface(tmp0, Collection)) {
          tmp_0 = tmp0.r();
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
        var _iterator__ex2g4s = tmp0.t();
        while (_iterator__ex2g4s.u()) {
          var element = _iterator__ex2g4s.v();
          if (element instanceof JsonIgnoreUnknownKeys) {
            tmp$ret$0 = true;
            break $l$block_0;
          }
        }
        tmp$ret$0 = false;
      }
      tmp = tmp$ret$0;
    }
    return tmp;
  }
  function getJsonNameIndex(_this__u8e3s4, json, name) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    if (decodeCaseInsensitive(json, _this__u8e3s4)) {
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$0 = name.toLowerCase();
      return getJsonNameIndexSlowPath(_this__u8e3s4, json, tmp$ret$0);
    }
    var strategy = namingStrategy(_this__u8e3s4, json);
    if (!(strategy == null))
      return getJsonNameIndexSlowPath(_this__u8e3s4, json, name);
    var index = _this__u8e3s4.rp(name);
    if (!(index === -3))
      return index;
    if (!json.z18_1.d1b_1)
      return index;
    return getJsonNameIndexSlowPath(_this__u8e3s4, json, name);
  }
  function getJsonNameIndexOrThrow(_this__u8e3s4, json, name, suffix) {
    suffix = suffix === VOID ? '' : suffix;
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var index = getJsonNameIndex(_this__u8e3s4, json, name);
    if (index === -3)
      throw SerializationException$SerializationException_init_$Create$(_this__u8e3s4.lp() + " does not contain element with name '" + name + "'" + suffix);
    return index;
  }
  function getJsonElementName(_this__u8e3s4, json, index) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var strategy = namingStrategy(_this__u8e3s4, json);
    return strategy == null ? _this__u8e3s4.qp(index) : serializationNamesIndices(_this__u8e3s4, json, strategy)[index];
  }
  function getJsonEncodedNames(_this__u8e3s4, json) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var strategy = namingStrategy(_this__u8e3s4, json);
    return strategy == null ? jsonCachedSerialNames(_this__u8e3s4) : toSet(serializationNamesIndices(_this__u8e3s4, json, strategy));
  }
  function decodeCaseInsensitive(_this__u8e3s4, descriptor) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    return _this__u8e3s4.z18_1.f1b_1 && equals(descriptor.mp(), SerialKind$ENUM$getInstance());
  }
  function getJsonNameIndexSlowPath(_this__u8e3s4, json, name) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var tmp0_elvis_lhs = deserializationNamesMap(json, _this__u8e3s4).n2(name);
    return tmp0_elvis_lhs == null ? -3 : tmp0_elvis_lhs;
  }
  function namingStrategy(_this__u8e3s4, json) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    return equals(_this__u8e3s4.mp(), StructureKind$CLASS$getInstance()) ? json.z18_1.e1b_1 : null;
  }
  function serializationNamesIndices(_this__u8e3s4, json, strategy) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var tmp = get_schemaCache(json);
    var tmp_0 = get_JsonSerializationNamesKey();
    return tmp.u1e(_this__u8e3s4, tmp_0, serializationNamesIndices$lambda(_this__u8e3s4, strategy));
  }
  function deserializationNamesMap(_this__u8e3s4, descriptor) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var tmp = get_schemaCache(_this__u8e3s4);
    var tmp_0 = get_JsonDeserializationNamesKey();
    return tmp.u1e(descriptor, tmp_0, deserializationNamesMap$lambda(descriptor, _this__u8e3s4));
  }
  function buildDeserializationNamesMap(_this__u8e3s4, json) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    // Inline function 'kotlin.collections.mutableMapOf' call
    var builder = LinkedHashMap$LinkedHashMap_init_$Create$();
    var useLowercaseEnums = decodeCaseInsensitive(json, _this__u8e3s4);
    var strategyForClasses = namingStrategy(_this__u8e3s4, json);
    var inductionVariable = 0;
    var last = _this__u8e3s4.op();
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.collections.filterIsInstance' call
        var tmp0 = _this__u8e3s4.sp(i);
        // Inline function 'kotlin.collections.filterIsInstanceTo' call
        var destination = ArrayList$ArrayList_init_$Create$();
        var _iterator__ex2g4s = tmp0.t();
        while (_iterator__ex2g4s.u()) {
          var element = _iterator__ex2g4s.v();
          if (element instanceof JsonNames) {
            destination.c1(element);
          }
        }
        var tmp0_safe_receiver = singleOrNull(destination);
        var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.v1e_1;
        if (tmp1_safe_receiver == null)
          null;
        else {
          // Inline function 'kotlin.collections.forEach' call
          var inductionVariable_0 = 0;
          var last_0 = tmp1_safe_receiver.length;
          while (inductionVariable_0 < last_0) {
            var element_0 = tmp1_safe_receiver[inductionVariable_0];
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var tmp;
            if (useLowercaseEnums) {
              // Inline function 'kotlin.text.lowercase' call
              // Inline function 'kotlin.js.asDynamic' call
              tmp = element_0.toLowerCase();
            } else {
              tmp = element_0;
            }
            buildDeserializationNamesMap$putOrThrow(builder, _this__u8e3s4, tmp, i);
          }
        }
        var tmp_0;
        if (useLowercaseEnums) {
          // Inline function 'kotlin.text.lowercase' call
          // Inline function 'kotlin.js.asDynamic' call
          tmp_0 = _this__u8e3s4.qp(i).toLowerCase();
        } else if (!(strategyForClasses == null)) {
          tmp_0 = strategyForClasses.f1d(_this__u8e3s4, i, _this__u8e3s4.qp(i));
        } else {
          tmp_0 = null;
        }
        var nameToPut = tmp_0;
        if (nameToPut == null)
          null;
        else {
          // Inline function 'kotlin.let' call
          buildDeserializationNamesMap$putOrThrow(builder, _this__u8e3s4, nameToPut, i);
        }
      }
       while (inductionVariable < last);
    // Inline function 'kotlin.collections.ifEmpty' call
    var tmp_1;
    if (builder.r()) {
      tmp_1 = emptyMap();
    } else {
      tmp_1 = builder;
    }
    return tmp_1;
  }
  function serializationNamesIndices$lambda($this_serializationNamesIndices, $strategy) {
    return function () {
      // Inline function 'kotlin.collections.mutableSetOf' call
      var trackingSet = LinkedHashSet$LinkedHashSet_init_$Create$();
      var tmp = 0;
      var tmp_0 = $this_serializationNamesIndices.op();
      // Inline function 'kotlin.arrayOfNulls' call
      var tmp_1 = Array(tmp_0);
      while (tmp < tmp_0) {
        var tmp_2 = tmp;
        var baseName = $this_serializationNamesIndices.qp(tmp_2);
        var name = $strategy.f1d($this_serializationNamesIndices, tmp_2, baseName);
        if (!trackingSet.c1(name))
          throw new JsonEncodingException("The transformed name '" + name + "' for property " + baseName + ' already exists ' + ('in ' + toString($this_serializationNamesIndices)), $this_serializationNamesIndices.lp());
        tmp_1[tmp_2] = name;
        tmp = tmp + 1 | 0;
      }
      return tmp_1;
    };
  }
  function deserializationNamesMap$lambda($descriptor, $this_deserializationNamesMap) {
    return function () {
      return buildDeserializationNamesMap($descriptor, $this_deserializationNamesMap);
    };
  }
  function buildDeserializationNamesMap$putOrThrow(_this__u8e3s4, $this_buildDeserializationNamesMap, name, index) {
    var entity = equals($this_buildDeserializationNamesMap.mp(), SerialKind$ENUM$getInstance()) ? 'enum value' : 'property';
    // Inline function 'kotlin.collections.contains' call
    // Inline function 'kotlin.collections.containsKey' call
    if ((isInterface(_this__u8e3s4, KtMap) ? _this__u8e3s4 : THROW_CCE()).l2(name)) {
      throw decodingExceptionOf("The suggested name '" + name + "' for " + entity + ' ' + $this_buildDeserializationNamesMap.qp(index) + ' is already one of the names for ' + entity + ' ' + ($this_buildDeserializationNamesMap.qp(getValue(_this__u8e3s4, name)) + ' in ' + toString($this_buildDeserializationNamesMap)));
    }
    // Inline function 'kotlin.collections.set' call
    _this__u8e3s4.v2(name, index);
  }
  var properties_initialized_JsonNamesMap_kt_ljpf42;
  function _init_properties_JsonNamesMap_kt__cbbp0k() {
    var state = properties_initialized_JsonNamesMap_kt_ljpf42;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_JsonNamesMap_kt_ljpf42 = 0;
    try {
      JsonDeserializationNamesKey = new DescriptorSchemaCache$Key();
      JsonSerializationNamesKey = new DescriptorSchemaCache$Key();
    } catch ($p) {
      var reason = $p;
      properties_initialized_JsonNamesMap_kt_ljpf42 = 2;
      staticInitializationFailure(reason);
    }
  }
  var JsonPath$Tombstone$instance;
  var JsonPath$RedactedKey$instance;
  function JsonPath$Tombstone() {
  }
  function JsonPath$RedactedKey() {
  }
  function JsonPath$resize($this) {
    var newSize = imul($this.a1f_1, 2);
    $this.y1e_1 = copyOf($this.y1e_1, newSize);
    var tmp = 0;
    var tmp_0 = new Int32Array(newSize);
    while (tmp < newSize) {
      tmp_0[tmp] = -1;
      tmp = tmp + 1 | 0;
    }
    var newIndices = tmp_0;
    // Inline function 'kotlin.collections.copyInto' call
    var this_0 = $this.z1e_1;
    var endIndex = this_0.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(this_0, newIndices, 0, 0, endIndex);
    $this.z1e_1 = newIndices;
  }
  function JsonPath(configuration) {
    this.w1e_1 = configuration.k1b_1;
    this.x1e_1 = configuration.j1b_1;
    // Inline function 'kotlin.arrayOfNulls' call
    this.y1e_1 = Array(8);
    var tmp = 0;
    var tmp_0 = new Int32Array(8);
    while (tmp < 8) {
      tmp_0[tmp] = -1;
      tmp = tmp + 1 | 0;
    }
    this.z1e_1 = tmp_0;
    this.a1f_1 = -1;
  }
  protoOf(JsonPath).b1f = function (sd) {
    this.a1f_1 = this.a1f_1 + 1 | 0;
    var depth = this.a1f_1;
    if (depth >= this.w1e_1) {
      jsonTooNested(this.w1e_1);
    }
    if (depth === this.y1e_1.length) {
      JsonPath$resize(this);
    }
    this.y1e_1[depth] = sd;
  };
  protoOf(JsonPath).c1f = function (index) {
    this.z1e_1[this.a1f_1] = index;
  };
  protoOf(JsonPath).d1f = function (key) {
    var tmp;
    if (!(this.z1e_1[this.a1f_1] === -2)) {
      this.a1f_1 = this.a1f_1 + 1 | 0;
      tmp = this.a1f_1 === this.y1e_1.length;
    } else {
      tmp = false;
    }
    if (tmp) {
      JsonPath$resize(this);
    }
    this.y1e_1[this.a1f_1] = this.x1e_1 ? key : JsonPath$RedactedKey$instance;
    this.z1e_1[this.a1f_1] = -2;
  };
  protoOf(JsonPath).e1f = function () {
    if (this.z1e_1[this.a1f_1] === -2) {
      this.y1e_1[this.a1f_1] = JsonPath$Tombstone$instance;
    }
  };
  protoOf(JsonPath).f1f = function () {
    var depth = this.a1f_1;
    if (this.z1e_1[depth] === -2) {
      this.z1e_1[depth] = -1;
      this.a1f_1 = this.a1f_1 - 1 | 0;
    }
    if (!(this.a1f_1 === -1)) {
      this.a1f_1 = this.a1f_1 - 1 | 0;
    }
  };
  protoOf(JsonPath).g1f = function () {
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$_0();
    this_0.q('$');
    // Inline function 'kotlin.repeat' call
    var times = this.a1f_1 + 1 | 0;
    var inductionVariable = 0;
    if (inductionVariable < times)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var element = this.y1e_1[index];
        if (!(element == null) && isInterface(element, SerialDescriptor)) {
          if (equals(element.mp(), StructureKind$LIST$getInstance())) {
            if (!(this.z1e_1[index] === -1)) {
              this_0.q('[');
              this_0.hc(this.z1e_1[index]);
              this_0.q(']');
            }
          } else {
            var idx = this.z1e_1[index];
            if (idx >= 0) {
              this_0.q('.');
              this_0.q(element.qp(idx));
            }
          }
        } else {
          if (element === JsonPath$RedactedKey$instance) {
            this_0.q('[<debug info disabled>]');
          } else {
            if (!(element === JsonPath$Tombstone$instance)) {
              this_0.q('[');
              this_0.q("'");
              this_0.w(element);
              this_0.q("'");
              this_0.q(']');
            }
          }
        }
      }
       while (inductionVariable < times);
    return this_0.toString();
  };
  protoOf(JsonPath).toString = function () {
    return this.g1f();
  };
  function JsonSerializersModuleValidator$checkKind($this, descriptor, actualClass) {
    var kind = descriptor.mp();
    var tmp;
    if (kind instanceof PolymorphicKind) {
      tmp = true;
    } else {
      tmp = equals(kind, SerialKind$CONTEXTUAL$getInstance());
    }
    if (tmp) {
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Serializer for ' + actualClass.o() + " can't be registered as a subclass for polymorphic serialization " + ('because its kind ' + kind.toString() + ' is not concrete. To work with multiple hierarchies, register it as a base class.'));
    }
    if ($this.h1f_1)
      return Unit$instance;
    if (!$this.i1f_1)
      return Unit$instance;
    var tmp_0;
    var tmp_1;
    if (equals(kind, StructureKind$LIST$getInstance()) || equals(kind, StructureKind$MAP$getInstance())) {
      tmp_1 = true;
    } else {
      tmp_1 = kind instanceof PrimitiveKind;
    }
    if (tmp_1) {
      tmp_0 = true;
    } else {
      tmp_0 = kind instanceof SerialKind$ENUM;
    }
    if (tmp_0) {
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Serializer for ' + actualClass.o() + ' of kind ' + kind.toString() + ' cannot be serialized polymorphically with class discriminator.');
    }
  }
  function JsonSerializersModuleValidator(configuration) {
    this.h1f_1 = configuration.a1b_1;
    this.i1f_1 = !configuration.i1b_1.equals(ClassDiscriminatorMode$NONE$getInstance());
  }
  protoOf(JsonSerializersModuleValidator).e18 = function (kClass, provider) {
  };
  protoOf(JsonSerializersModuleValidator).h18 = function (baseClass, actualClass, actualSerializer) {
    var descriptor = actualSerializer.do();
    JsonSerializersModuleValidator$checkKind(this, descriptor, actualClass);
  };
  protoOf(JsonSerializersModuleValidator).i18 = function (baseClass, defaultSerializerProvider) {
  };
  protoOf(JsonSerializersModuleValidator).j18 = function (baseClass, defaultDeserializerProvider) {
  };
  function encodeByWriter(json, writer, serializer, value) {
    var tmp = LexerMode$OBJ$getInstance();
    // Inline function 'kotlin.arrayOfNulls' call
    var size = get_entries().e1();
    var tmp$ret$0 = Array(size);
    var encoder = StreamingJsonEncoder$StreamingJsonEncoder_init_$Create$(writer, json, tmp, tmp$ret$0);
    encoder.xs(serializer, value);
  }
  function JsonTreeReader$readObject($this) {
    // Inline function 'kotlinx.serialization.json.internal.JsonTreeReader.readObjectImpl' call
    var lastToken = $this.s1f_1.x1f(6);
    if ($this.s1f_1.y1f() === 4) {
      $this.s1f_1.s1e('Unexpected leading comma');
    }
    // Inline function 'kotlin.collections.linkedMapOf' call
    var result = LinkedHashMap$LinkedHashMap_init_$Create$();
    $l$loop: while ($this.s1f_1.z1f()) {
      var key = $this.t1f_1 ? $this.s1f_1.b1g() : $this.s1f_1.a1g();
      $this.s1f_1.x1f(5);
      var element = $this.c1g();
      // Inline function 'kotlin.collections.set' call
      result.v2(key, element);
      lastToken = $this.s1f_1.d1g();
      var tmp0_subject = lastToken;
      if (tmp0_subject !== 4)
        if (tmp0_subject === 7)
          break $l$loop;
        else {
          $this.s1f_1.s1e('Expected end of the object or comma');
        }
    }
    if (lastToken === 6) {
      $this.s1f_1.x1f(7);
    } else if (lastToken === 4) {
      if (!$this.u1f_1) {
        invalidTrailingComma($this.s1f_1);
      }
      $this.s1f_1.x1f(7);
    }
    return new JsonObject(result);
  }
  function JsonTreeReader$readObject_0($this, $receiver, $completion) {
    return (new JsonTreeReader$$readObjectCOROUTINE$($this, $receiver, $completion)).u8();
  }
  function JsonTreeReader$readArray($this) {
    var lastToken = $this.s1f_1.d1g();
    if ($this.s1f_1.y1f() === 4) {
      $this.s1f_1.s1e('Unexpected leading comma');
    }
    // Inline function 'kotlin.collections.arrayListOf' call
    var result = ArrayList$ArrayList_init_$Create$();
    $l$loop: while ($this.s1f_1.z1f()) {
      var element = $this.c1g();
      result.c1(element);
      lastToken = $this.s1f_1.d1g();
      if (!(lastToken === 4)) {
        var tmp0 = $this.s1f_1;
        // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.require' call
        var condition = lastToken === 9;
        var position = tmp0.s19_1;
        if (!condition) {
          var tmp$ret$2 = 'Expected end of the array or comma';
          tmp0.s1e(tmp$ret$2, position);
        }
        break $l$loop;
      }
    }
    if (lastToken === 8) {
      $this.s1f_1.x1f(9);
    } else if (lastToken === 4) {
      if (!$this.u1f_1) {
        invalidTrailingComma($this.s1f_1, 'array');
      }
      $this.s1f_1.x1f(9);
    }
    return new JsonArray(result);
  }
  function JsonTreeReader$readValue($this, isString) {
    var tmp;
    if ($this.t1f_1 || !isString) {
      tmp = $this.s1f_1.b1g();
    } else {
      tmp = $this.s1f_1.a1g();
    }
    var string = tmp;
    if (!isString && string === 'null')
      return JsonNull$getInstance();
    return new JsonLiteral(string, isString);
  }
  function JsonTreeReader$readDeepRecursive($this) {
    return invoke(new DeepRecursiveFunction(JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda_0($this, null)), Unit$instance);
  }
  function JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda(this$0, resultContinuation) {
    this.a1h_1 = this$0;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda).f1h = function ($this$DeepRecursiveFunction, it, $completion) {
    return this.g1h($this$DeepRecursiveFunction, it, $completion).u8();
  };
  protoOf(JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda).g9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof DeepRecursiveScope ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.f1h(tmp_0, tmp_1 instanceof Unit ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 3;
            var tmp0_subject = this.a1h_1.s1f_1.y1f();
            if (tmp0_subject === 1) {
              this.d1h_1 = JsonTreeReader$readValue(this.a1h_1, true);
              this.m8_1 = 2;
              continue $sm;
            } else {
              if (tmp0_subject === 0) {
                this.d1h_1 = JsonTreeReader$readValue(this.a1h_1, false);
                this.m8_1 = 2;
                continue $sm;
              } else {
                if (tmp0_subject === 6) {
                  this.e1h_1 = this.a1h_1;
                  this.e1h_1.w1f_1 = this.e1h_1.w1f_1 + 1 | 0;
                  if (this.e1h_1.w1f_1 >= this.e1h_1.v1f_1) {
                    jsonTooNested(this.e1h_1.v1f_1);
                  }
                  this.m8_1 = 1;
                  suspendResult = JsonTreeReader$readObject_0(this.a1h_1, this.b1h_1, this);
                  if (suspendResult === get_COROUTINE_SUSPENDED()) {
                    return suspendResult;
                  }
                  continue $sm;
                } else {
                  if (tmp0_subject === 8) {
                    var this_0 = this.a1h_1;
                    this_0.w1f_1 = this_0.w1f_1 + 1 | 0;
                    if (this_0.w1f_1 >= this_0.v1f_1) {
                      jsonTooNested(this_0.v1f_1);
                    }
                    var result = JsonTreeReader$readArray(this.a1h_1);
                    this_0.w1f_1 = this_0.w1f_1 - 1 | 0;
                    this.d1h_1 = result;
                    this.m8_1 = 2;
                    continue $sm;
                  } else {
                    this.a1h_1.s1f_1.s1e("Can't begin reading element, unexpected token");
                  }
                }
              }
            }

            break;
          case 1:
            var result_0 = suspendResult;
            this.e1h_1.w1f_1 = this.e1h_1.w1f_1 - 1 | 0;
            this.d1h_1 = result_0;
            this.m8_1 = 2;
            continue $sm;
          case 2:
            return this.d1h_1;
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
  protoOf(JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda).g1h = function ($this$DeepRecursiveFunction, it, completion) {
    var i = new JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda(this.a1h_1, completion);
    i.b1h_1 = $this$DeepRecursiveFunction;
    i.c1h_1 = it;
    return i;
  };
  function JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda_0(this$0, resultContinuation) {
    var i = new JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda(this$0, resultContinuation);
    return constructCallableReference(function ($this$DeepRecursiveFunction, it, $completion) {
      return i.f1h($this$DeepRecursiveFunction, it, $completion);
    }, 2);
  }
  function JsonTreeReader$$readObjectCOROUTINE$(_this__u8e3s4, _this__u8e3s4_0, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.m1g_1 = _this__u8e3s4;
    this.n1g_1 = _this__u8e3s4_0;
  }
  protoOf(JsonTreeReader$$readObjectCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 5;
            this.p1g_1 = this.m1g_1;
            this.q1g_1 = this.p1g_1.s1f_1.x1f(6);
            if (this.p1g_1.s1f_1.y1f() === 4) {
              this.p1g_1.s1f_1.s1e('Unexpected leading comma');
            }

            this.o1g_1 = LinkedHashMap$LinkedHashMap_init_$Create$();
            this.m8_1 = 1;
            continue $sm;
          case 1:
            if (!this.p1g_1.s1f_1.z1f()) {
              this.m8_1 = 4;
              continue $sm;
            }

            this.r1g_1 = this.p1g_1.t1f_1 ? this.p1g_1.s1f_1.b1g() : this.p1g_1.s1f_1.a1g();
            this.p1g_1.s1f_1.x1f(5);
            this.m8_1 = 2;
            suspendResult = this.n1g_1.zl(Unit$instance, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            var element = suspendResult;
            var tmp0 = this.o1g_1;
            var key = this.r1g_1;
            tmp0.v2(key, element);
            this.q1g_1 = this.p1g_1.s1f_1.d1g();
            var tmp0_subject = this.q1g_1;
            if (tmp0_subject === 4) {
              this.m8_1 = 3;
              continue $sm;
            } else {
              if (tmp0_subject === 7) {
                this.m8_1 = 4;
                continue $sm;
              } else {
                this.p1g_1.s1f_1.s1e('Expected end of the object or comma');
              }
            }

            break;
          case 3:
            this.m8_1 = 1;
            continue $sm;
          case 4:
            if (this.q1g_1 === 6) {
              this.p1g_1.s1f_1.x1f(7);
            } else if (this.q1g_1 === 4) {
              if (!this.p1g_1.u1f_1) {
                invalidTrailingComma(this.p1g_1.s1f_1);
              }
              this.p1g_1.s1f_1.x1f(7);
            }

            return new JsonObject(this.o1g_1);
          case 5:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 5) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  function JsonTreeReader(configuration, lexer) {
    this.s1f_1 = lexer;
    this.t1f_1 = configuration.u1a_1;
    this.u1f_1 = configuration.g1b_1;
    this.v1f_1 = configuration.k1b_1;
    this.w1f_1 = this.s1f_1.t19_1.a1f_1;
  }
  protoOf(JsonTreeReader).c1g = function () {
    var token = this.s1f_1.y1f();
    var tmp;
    if (token === 1) {
      tmp = JsonTreeReader$readValue(this, true);
    } else if (token === 0) {
      tmp = JsonTreeReader$readValue(this, false);
    } else if (token === 6) {
      this.w1f_1 = this.w1f_1 + 1 | 0;
      if (this.w1f_1 >= this.v1f_1) {
        jsonTooNested(this.v1f_1);
      }
      var result;
      if (this.w1f_1 === 200) {
        this.w1f_1 = this.w1f_1 - 1 | 0;
        result = JsonTreeReader$readDeepRecursive(this);
      } else {
        result = JsonTreeReader$readObject(this);
        this.w1f_1 = this.w1f_1 - 1 | 0;
      }
      tmp = result;
    } else if (token === 8) {
      // Inline function 'kotlinx.serialization.json.internal.JsonTreeReader.withDepthControl' call
      this.w1f_1 = this.w1f_1 + 1 | 0;
      if (this.w1f_1 >= this.v1f_1) {
        jsonTooNested(this.v1f_1);
      }
      var result_0 = JsonTreeReader$readArray(this);
      this.w1f_1 = this.w1f_1 - 1 | 0;
      tmp = result_0;
    } else {
      this.s1f_1.s1e('Cannot read Json element because of unexpected ' + tokenDescription(token));
    }
    return tmp;
  };
  function jsonTooNested(maxStackDepth) {
    throw decodingExceptionOf('Json input is too nested and may be impossible to parse without stack overflow.', 'Current nesting limit is ' + maxStackDepth + ". To adjust it, use 'maxNestingDepth' in 'Json {}' builder.");
  }
  var LexerMode$static_init_state;
  function LexerMode$static_init() {
    var state = LexerMode$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(LexerMode);
    }
    LexerMode$static_init_state = 0;
    try {
      LexerMode$OBJ$instance = new LexerMode('OBJ', 0, Char$__init__impl__fq95zl(123), Char$__init__impl__fq95zl(125));
      LexerMode$LIST$instance = new LexerMode('LIST', 1, Char$__init__impl__fq95zl(91), Char$__init__impl__fq95zl(93));
      LexerMode$MAP$instance = new LexerMode('MAP', 2, Char$__init__impl__fq95zl(123), Char$__init__impl__fq95zl(125));
      LexerMode$POLY_OBJ$instance = new LexerMode('POLY_OBJ', 3, Char$__init__impl__fq95zl(91), Char$__init__impl__fq95zl(93));
    } catch ($p) {
      var reason = $p;
      LexerMode$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var LexerMode$OBJ$instance;
  var LexerMode$LIST$instance;
  var LexerMode$MAP$instance;
  var LexerMode$POLY_OBJ$instance;
  function LexerMode$values() {
    LexerMode$static_init();
    return [LexerMode$OBJ$getInstance(), LexerMode$LIST$getInstance(), LexerMode$MAP$getInstance(), LexerMode$POLY_OBJ$getInstance()];
  }
  function get_entries() {
    LexerMode$static_init();
    if (LexerMode$ENTRIES == null)
      LexerMode$ENTRIES = enumEntries(LexerMode$values());
    return LexerMode$ENTRIES;
  }
  function LexerMode$OBJ$getInstance() {
    LexerMode$static_init();
    return LexerMode$OBJ$instance;
  }
  function LexerMode$LIST$getInstance() {
    LexerMode$static_init();
    return LexerMode$LIST$instance;
  }
  function LexerMode$MAP$getInstance() {
    LexerMode$static_init();
    return LexerMode$MAP$instance;
  }
  function LexerMode$POLY_OBJ$getInstance() {
    LexerMode$static_init();
    return LexerMode$POLY_OBJ$instance;
  }
  var LexerMode$ENTRIES;
  function LexerMode(name, ordinal, begin, end) {
    Enum.call(this, name, ordinal);
    this.j1h_1 = begin;
    this.k1h_1 = end;
  }
  function modeFor(_this__u8e3s4, desc) {
    var tmp0_subject = desc.mp();
    var tmp;
    if (tmp0_subject instanceof PolymorphicKind) {
      tmp = LexerMode$POLY_OBJ$getInstance();
    } else {
      if (equals(tmp0_subject, StructureKind$LIST$getInstance())) {
        tmp = LexerMode$LIST$getInstance();
      } else {
        if (equals(tmp0_subject, StructureKind$MAP$getInstance())) {
          // Inline function 'kotlinx.serialization.json.internal.selectMapMode' call
          var keyDescriptor = carrierDescriptor(desc.tp(0), _this__u8e3s4.ur());
          var keyKind = keyDescriptor.mp();
          var tmp_0;
          var tmp_1;
          if (keyKind instanceof PrimitiveKind) {
            tmp_1 = true;
          } else {
            tmp_1 = equals(keyKind, SerialKind$ENUM$getInstance());
          }
          if (tmp_1) {
            tmp_0 = LexerMode$MAP$getInstance();
          } else {
            if (_this__u8e3s4.z18_1.v1a_1) {
              tmp_0 = LexerMode$LIST$getInstance();
            } else {
              throw InvalidKeyKindException(keyDescriptor);
            }
          }
          tmp = tmp_0;
        } else {
          tmp = LexerMode$OBJ$getInstance();
        }
      }
    }
    return tmp;
  }
  function carrierDescriptor(_this__u8e3s4, module_0) {
    var tmp;
    if (equals(_this__u8e3s4.mp(), SerialKind$CONTEXTUAL$getInstance())) {
      var tmp0_safe_receiver = getContextualDescriptor(module_0, _this__u8e3s4);
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : carrierDescriptor(tmp0_safe_receiver, module_0);
      tmp = tmp1_elvis_lhs == null ? _this__u8e3s4 : tmp1_elvis_lhs;
    } else if (_this__u8e3s4.np()) {
      tmp = carrierDescriptor(_this__u8e3s4.tp(0), module_0);
    } else {
      tmp = _this__u8e3s4;
    }
    return tmp;
  }
  function classDiscriminator(_this__u8e3s4, json) {
    var _iterator__ex2g4s = _this__u8e3s4.pp().t();
    while (_iterator__ex2g4s.u()) {
      var annotation = _iterator__ex2g4s.v();
      if (annotation instanceof JsonClassDiscriminator)
        return annotation.l1h_1;
    }
    return json.z18_1.b1b_1;
  }
  function throwJsonElementPolymorphicException(serialName, element) {
    var tmp0_shortMessage = 'Class with serial name ' + serialName + ' cannot be serialized polymorphically because it is represented as ' + getKClassFromExpression(element).o() + '.';
    throw new JsonEncodingException(tmp0_shortMessage, serialName, 'Make sure that its JsonTransformingSerializer returns JsonObject, so class discriminator can be added to it.');
  }
  function access$checkEncodingConflicts$tPolymorphicKt($receiver, serializer, actualSerializer, classDiscriminator) {
    return checkEncodingConflicts($receiver, serializer, actualSerializer, classDiscriminator);
  }
  function checkKind(kind) {
    if (kind instanceof SerialKind$ENUM) {
      // Inline function 'kotlin.error' call
      var message = "Enums cannot be serialized polymorphically with 'type' parameter. You can use 'JsonBuilder.useArrayPolymorphism' instead";
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    if (kind instanceof PrimitiveKind) {
      // Inline function 'kotlin.error' call
      var message_0 = "Primitives cannot be serialized polymorphically with 'type' parameter. You can use 'JsonBuilder.useArrayPolymorphism' instead";
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message_0));
    }
    if (kind instanceof PolymorphicKind) {
      // Inline function 'kotlin.error' call
      var message_1 = 'Actual serializer for polymorphic cannot be polymorphic itself';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message_1));
    }
  }
  function checkEncodingConflicts(_this__u8e3s4, serializer, actualSerializer, classDiscriminator) {
    if (getJsonEncodedNames(actualSerializer.do(), _this__u8e3s4).i2(classDiscriminator)) {
      var baseName = serializer.do().lp();
      var actualName = actualSerializer.do().lp();
      var text = _this__u8e3s4.z18_1.i1b_1.equals(ClassDiscriminatorMode$ALL_JSON_OBJECTS$getInstance()) && baseName === actualName ? 'in ALL_JSON_OBJECTS class discriminator mode' : "as base class '" + baseName + "'";
      var tmp0_shortMessage = "Class '" + actualName + "' cannot be serialized " + text + ' because' + (" it has property name that conflicts with JSON class discriminator '" + classDiscriminator + "'.");
      var tmp1_hint = 'You can either change class discriminator in JsonConfiguration, or rename property with @SerialName annotation.';
      throw new JsonEncodingException(tmp0_shortMessage, actualName, tmp1_hint);
    }
  }
  function PolymorphicJsonDecoder() {
  }
  function DescriptorSchemaCache$Key() {
  }
  function DescriptorSchemaCache() {
    this.t1e_1 = createMapForCache(16);
  }
  protoOf(DescriptorSchemaCache).n1h = function (descriptor, key, value) {
    // Inline function 'kotlin.collections.getOrPut' call
    var this_0 = this.t1e_1;
    var value_0 = this_0.n2(descriptor);
    var tmp;
    if (value_0 == null) {
      var answer = createMapForCache(2);
      this_0.v2(descriptor, answer);
      tmp = answer;
    } else {
      tmp = value_0;
    }
    var tmp0 = tmp;
    var tmp2 = key instanceof DescriptorSchemaCache$Key ? key : THROW_CCE();
    // Inline function 'kotlin.collections.set' call
    var value_1 = !(value == null) ? value : THROW_CCE();
    tmp0.v2(tmp2, value_1);
  };
  protoOf(DescriptorSchemaCache).u1e = function (descriptor, key, defaultValue) {
    var tmp0_safe_receiver = this.o1h(descriptor, key);
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return tmp0_safe_receiver;
    }
    var value = defaultValue();
    this.n1h(descriptor, key, value);
    return value;
  };
  protoOf(DescriptorSchemaCache).o1h = function (descriptor, key) {
    var tmp0_safe_receiver = this.t1e_1.n2(descriptor);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      tmp = tmp0_safe_receiver.n2(key instanceof DescriptorSchemaCache$Key ? key : THROW_CCE());
    }
    var tmp_0 = tmp;
    return !(tmp_0 == null) && !(tmp_0 == null) ? tmp_0 : null;
  };
  var StreamingJsonDecoder$static_init_state;
  function StreamingJsonDecoder$static_init() {
    var state = StreamingJsonDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(StreamingJsonDecoder);
    }
    StreamingJsonDecoder$static_init_state = 0;
    try {
      AbstractDecoder$static_init();
    } catch ($p) {
      var reason = $p;
      StreamingJsonDecoder$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function StreamingJsonDecoder$DiscriminatorHolder(discriminatorToSkip) {
    this.p1h_1 = discriminatorToSkip;
  }
  function StreamingJsonDecoder$trySkip($this, $receiver, unknownKey) {
    if ($receiver == null)
      return false;
    if ($receiver.p1h_1 === unknownKey) {
      $receiver.p1h_1 = null;
      return true;
    }
    return false;
  }
  function StreamingJsonDecoder$skipLeftoverElements($this, descriptor) {
    while (!($this.wr(descriptor) === -1)) {
    }
  }
  function StreamingJsonDecoder$checkLeadingComma($this) {
    if ($this.l19_1.y1f() === 4) {
      $this.l19_1.s1e('Unexpected leading comma');
    }
  }
  function StreamingJsonDecoder$decodeMapIndex($this) {
    var hasComma = false;
    var decodingKey = !(($this.n19_1 % 2 | 0) === 0);
    if (decodingKey) {
      if (!($this.n19_1 === -1)) {
        hasComma = $this.l19_1.r1h();
      }
    } else {
      $this.l19_1.q1h(Char$__init__impl__fq95zl(58));
    }
    var tmp;
    if ($this.l19_1.z1f()) {
      if (decodingKey) {
        if ($this.n19_1 === -1) {
          var tmp0 = $this.l19_1;
          // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.require' call
          var condition = !hasComma;
          var position = tmp0.s19_1;
          if (!condition) {
            var tmp$ret$1 = 'Unexpected leading comma';
            tmp0.s1e(tmp$ret$1, position);
          }
        } else {
          var tmp0_0 = $this.l19_1;
          // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.require' call
          var condition_0 = hasComma;
          var position_0 = tmp0_0.s19_1;
          if (!condition_0) {
            var tmp$ret$3 = 'Expected comma after the key-value pair';
            tmp0_0.s1e(tmp$ret$3, position_0);
          }
        }
      }
      $this.n19_1 = $this.n19_1 + 1 | 0;
      tmp = $this.n19_1;
    } else {
      if (hasComma && !$this.j19_1.z18_1.g1b_1) {
        invalidTrailingComma($this.l19_1);
      }
      tmp = -1;
    }
    return tmp;
  }
  function StreamingJsonDecoder$coerceInputValue($this, descriptor, index) {
    var tmp0 = $this.j19_1;
    var tmp$ret$0;
    $l$block_2: {
      // Inline function 'kotlinx.serialization.json.internal.tryCoerceValue' call
      var isOptional = descriptor.up(index);
      var elementDescriptor = descriptor.tp(index);
      var tmp;
      if (isOptional && !elementDescriptor.ep()) {
        tmp = $this.l19_1.s1h(true);
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_2;
      }
      if (equals(elementDescriptor.mp(), SerialKind$ENUM$getInstance())) {
        var tmp_0;
        if (elementDescriptor.ep()) {
          tmp_0 = $this.l19_1.s1h(false);
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$0 = false;
          break $l$block_2;
        }
        var tmp0_elvis_lhs = $this.l19_1.t1h($this.p19_1.u1a_1);
        var tmp_1;
        if (tmp0_elvis_lhs == null) {
          tmp$ret$0 = false;
          break $l$block_2;
        } else {
          tmp_1 = tmp0_elvis_lhs;
        }
        var enumValue = tmp_1;
        var enumIndex = getJsonNameIndex(elementDescriptor, tmp0, enumValue);
        var coerceToNull = !tmp0.z18_1.x1a_1 && elementDescriptor.ep();
        if (enumIndex === -3 && (isOptional || coerceToNull)) {
          $this.l19_1.a1g();
          tmp$ret$0 = true;
          break $l$block_2;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  }
  function StreamingJsonDecoder$decodeObjectIndex($this, descriptor) {
    var hasComma = $this.l19_1.r1h();
    while ($this.l19_1.z1f()) {
      hasComma = false;
      var key = StreamingJsonDecoder$decodeStringKey($this);
      $this.l19_1.q1h(Char$__init__impl__fq95zl(58));
      var index = getJsonNameIndex(descriptor, $this.j19_1, key);
      var tmp;
      if (!(index === -3)) {
        var tmp_0;
        if ($this.p19_1.z1a_1 && StreamingJsonDecoder$coerceInputValue($this, descriptor, index)) {
          hasComma = $this.l19_1.r1h();
          tmp_0 = false;
        } else {
          var tmp0_safe_receiver = $this.q19_1;
          if (tmp0_safe_receiver == null)
            null;
          else {
            tmp0_safe_receiver.p1e(index);
          }
          return index;
        }
        tmp = tmp_0;
      } else {
        tmp = true;
      }
      var isUnknown = tmp;
      if (isUnknown) {
        hasComma = StreamingJsonDecoder$handleUnknown($this, descriptor, key);
      }
    }
    if (hasComma && !$this.j19_1.z18_1.g1b_1) {
      invalidTrailingComma($this.l19_1);
    }
    var tmp1_safe_receiver = $this.q19_1;
    var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.q1e();
    return tmp2_elvis_lhs == null ? -1 : tmp2_elvis_lhs;
  }
  function StreamingJsonDecoder$handleUnknown($this, descriptor, key) {
    if (ignoreUnknownKeys(descriptor, $this.j19_1) || StreamingJsonDecoder$trySkip($this, $this.o19_1, key)) {
      $this.l19_1.v1h($this.p19_1.u1a_1);
    } else {
      $this.l19_1.t19_1.f1f();
      $this.l19_1.u1h(key);
    }
    return $this.l19_1.r1h();
  }
  function StreamingJsonDecoder$decodeListIndex($this) {
    var hasComma = $this.l19_1.r1h();
    var tmp;
    if ($this.l19_1.z1f()) {
      if (!($this.n19_1 === -1) && !hasComma) {
        $this.l19_1.s1e('Expected end of the array or comma');
      }
      $this.n19_1 = $this.n19_1 + 1 | 0;
      tmp = $this.n19_1;
    } else {
      if (hasComma && !$this.j19_1.z18_1.g1b_1) {
        invalidTrailingComma($this.l19_1, 'array');
      }
      tmp = -1;
    }
    return tmp;
  }
  function StreamingJsonDecoder$decodeStringKey($this) {
    var tmp;
    if ($this.p19_1.u1a_1) {
      tmp = $this.l19_1.x1h();
    } else {
      tmp = $this.l19_1.w1h();
    }
    return tmp;
  }
  function StreamingJsonDecoder(json, mode, lexer, descriptor, discriminatorHolder) {
    StreamingJsonDecoder$static_init();
    AbstractDecoder.call(this);
    this.j19_1 = json;
    this.k19_1 = mode;
    this.l19_1 = lexer;
    this.m19_1 = this.j19_1.ur();
    this.n19_1 = -1;
    this.o19_1 = discriminatorHolder;
    this.p19_1 = this.j19_1.z18_1;
    this.q19_1 = this.p19_1.x1a_1 ? null : new JsonElementMarker(descriptor);
  }
  protoOf(StreamingJsonDecoder).l1b = function () {
    return this.j19_1;
  };
  protoOf(StreamingJsonDecoder).ur = function () {
    return this.m19_1;
  };
  protoOf(StreamingJsonDecoder).m1h = function () {
    var tmp0_safe_receiver = this.o19_1;
    return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.p1h_1;
  };
  protoOf(StreamingJsonDecoder).m1b = function () {
    return (new JsonTreeReader(this.j19_1.z18_1, this.l19_1)).c1g();
  };
  protoOf(StreamingJsonDecoder).er = function (deserializer) {
    try {
      var tmp;
      if (!(deserializer instanceof AbstractPolymorphicSerializer)) {
        tmp = true;
      } else {
        tmp = this.j19_1.z18_1.a1b_1;
      }
      if (tmp) {
        return deserializer.fo(this);
      }
      var discriminator = classDiscriminator(deserializer.do(), this.j19_1);
      var tmp0_elvis_lhs = this.l19_1.y1h(discriminator, this.p19_1.u1a_1);
      var tmp_0;
      if (tmp0_elvis_lhs == null) {
        var tmp2 = isInterface(deserializer, DeserializationStrategy) ? deserializer : THROW_CCE();
        var tmp$ret$0;
        $l$block: {
          // Inline function 'kotlinx.serialization.json.internal.decodeSerializableValuePolymorphic' call
          var tmp_1;
          if (!(tmp2 instanceof AbstractPolymorphicSerializer)) {
            tmp_1 = true;
          } else {
            tmp_1 = this.l1b().z18_1.a1b_1;
          }
          if (tmp_1) {
            tmp$ret$0 = tmp2.fo(this);
            break $l$block;
          }
          var discriminator_0 = classDiscriminator(tmp2.do(), this.l1b());
          var tmp2_0 = this.m1b();
          // Inline function 'kotlinx.serialization.json.internal.cast' call
          var serialName = tmp2.do().lp();
          if (!(tmp2_0 instanceof JsonObject)) {
            var tmp2_1 = 'Expected ' + getKClass(JsonObject).o() + ', but had ' + getKClassFromExpression(tmp2_0).o() + ' as the serialized body of ' + serialName;
            // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
            var path = this.l19_1.t19_1.g1f();
            var tmp_2;
            if (this.l1b().z18_1.j1b_1) {
              var tmp$ret$6 = toString(tmp2_0);
              tmp_2 = toString(minify(tmp$ret$6));
            } else {
              tmp_2 = null;
            }
            var inputValue = tmp_2;
            throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_1, path, null, inputValue), tmp2_1, -1, path, inputValue, null);
          }
          var jsonTree = tmp2_0;
          var tmp0_safe_receiver = jsonTree.u1b(discriminator_0);
          var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : get_jsonPrimitive(tmp0_safe_receiver);
          var type = tmp1_safe_receiver == null ? null : get_contentOrNull(tmp1_safe_receiver);
          var tmp_3;
          try {
            tmp_3 = findPolymorphicSerializer(tmp2, this, type);
          } catch ($p) {
            if ($p instanceof SerializationException) {
              var it = $p;
              // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
              var shortMessage = ensureNotNull(it.message);
              var tmp_4;
              if (this.l1b().z18_1.j1b_1) {
                var tmp$ret$10 = jsonTree.toString();
                tmp_4 = toString(minify(tmp$ret$10));
              } else {
                tmp_4 = null;
              }
              var inputValue_0 = tmp_4;
              throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, shortMessage, null, null, inputValue_0), shortMessage, -1, null, inputValue_0, null);
            } else {
              throw $p;
            }
          }
          var tmp_5 = tmp_3;
          var actualSerializer = isInterface(tmp_5, DeserializationStrategy) ? tmp_5 : THROW_CCE();
          tmp$ret$0 = readPolymorphicJson(this.l1b(), discriminator_0, jsonTree, actualSerializer);
        }
        return tmp$ret$0;
      } else {
        tmp_0 = tmp0_elvis_lhs;
      }
      var type_0 = tmp_0;
      var tmp_6;
      try {
        tmp_6 = findPolymorphicSerializer(deserializer, this, type_0);
      } catch ($p_0) {
        var tmp_7;
        if ($p_0 instanceof SerializationException) {
          var it_0 = $p_0;
          var message = removeSuffix(substringBefore(ensureNotNull(it_0.message), Char$__init__impl__fq95zl(10)), '.');
          var hint = substringAfter(ensureNotNull(it_0.message), Char$__init__impl__fq95zl(10), '');
          this.l19_1.s1e(message, VOID, hint);
        } else {
          throw $p_0;
        }
        tmp_6 = tmp_7;
      }
      var tmp_8 = tmp_6;
      var actualSerializer_0 = isInterface(tmp_8, DeserializationStrategy) ? tmp_8 : THROW_CCE();
      this.o19_1 = new StreamingJsonDecoder$DiscriminatorHolder(discriminator);
      return actualSerializer_0.fo(this);
    } catch ($p_1) {
      if ($p_1 instanceof MissingFieldException) {
        var e = $p_1;
        if (contains_0(ensureNotNull(e.message), 'at path'))
          throw e;
        throw missingFieldExceptionWithNewMessage(e, plus(e.message, ' at path: ') + this.l19_1.t19_1.g1f());
      } else {
        throw $p_1;
      }
    }
  };
  protoOf(StreamingJsonDecoder).fr = function (descriptor) {
    var newMode = modeFor(this.j19_1, descriptor);
    this.l19_1.t19_1.b1f(descriptor);
    this.l19_1.q1h(newMode.j1h_1);
    StreamingJsonDecoder$checkLeadingComma(this);
    switch (newMode.a1_1) {
      case 1:
      case 2:
      case 3:
        var tmp = new StreamingJsonDecoder(this.j19_1, newMode, this.l19_1, descriptor, this.o19_1);
        break;
      default:
        var tmp_0;
        if (this.k19_1.equals(newMode) && this.j19_1.z18_1.x1a_1) {
          tmp_0 = this;
        } else {
          tmp_0 = new StreamingJsonDecoder(this.j19_1, newMode, this.l19_1, descriptor, this.o19_1);
        }

        tmp = tmp_0;
        break;
    }
    return tmp;
  };
  protoOf(StreamingJsonDecoder).gr = function (descriptor) {
    if (descriptor.op() === 0 && ignoreUnknownKeys(descriptor, this.j19_1)) {
      StreamingJsonDecoder$skipLeftoverElements(this, descriptor);
    }
    if (this.l19_1.r1h() && !this.j19_1.z18_1.g1b_1) {
      invalidTrailingComma(this.l19_1, '');
    }
    this.l19_1.q1h(this.k19_1.k1h_1);
    this.l19_1.t19_1.f1f();
  };
  protoOf(StreamingJsonDecoder).qq = function () {
    var tmp;
    var tmp0_safe_receiver = this.q19_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.o1e_1;
    if (!(tmp1_elvis_lhs == null ? false : tmp1_elvis_lhs)) {
      tmp = !this.l19_1.z1h();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(StreamingJsonDecoder).rq = function () {
    return null;
  };
  protoOf(StreamingJsonDecoder).rr = function (descriptor, index, deserializer, previousValue) {
    var isMapKey = this.k19_1.equals(LexerMode$MAP$getInstance()) && (index & 1) === 0;
    if (isMapKey) {
      this.l19_1.t19_1.e1f();
    }
    var value = protoOf(AbstractDecoder).rr.call(this, descriptor, index, deserializer, previousValue);
    if (isMapKey) {
      this.l19_1.t19_1.d1f(value);
    }
    return value;
  };
  protoOf(StreamingJsonDecoder).wr = function (descriptor) {
    var index;
    switch (this.k19_1.a1_1) {
      case 0:
        index = StreamingJsonDecoder$decodeObjectIndex(this, descriptor);
        break;
      case 2:
        index = StreamingJsonDecoder$decodeMapIndex(this);
        break;
      default:
        index = StreamingJsonDecoder$decodeListIndex(this);
        break;
    }
    if (!this.k19_1.equals(LexerMode$MAP$getInstance())) {
      this.l19_1.t19_1.c1f(index);
    }
    return index;
  };
  protoOf(StreamingJsonDecoder).sq = function () {
    return this.l19_1.a1i();
  };
  protoOf(StreamingJsonDecoder).tq = function () {
    var value = this.l19_1.b1i();
    if (!(value === fromInt(convertToByte(value)))) {
      this.l19_1.s1e("Failed to parse byte for input '" + value.toString() + "'");
    }
    return convertToByte(value);
  };
  protoOf(StreamingJsonDecoder).uq = function () {
    var value = this.l19_1.b1i();
    if (!(value === fromInt(convertToShort(value)))) {
      this.l19_1.s1e("Failed to parse short for input '" + value.toString() + "'");
    }
    return convertToShort(value);
  };
  protoOf(StreamingJsonDecoder).vq = function () {
    var value = this.l19_1.b1i();
    if (!(value === fromInt(convertToInt(value)))) {
      this.l19_1.s1e("Failed to parse int for input '" + value.toString() + "'");
    }
    return convertToInt(value);
  };
  protoOf(StreamingJsonDecoder).wq = function () {
    return this.l19_1.b1i();
  };
  protoOf(StreamingJsonDecoder).xq = function () {
    var tmp0 = this.l19_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var input = tmp0.b1g();
      try {
        // Inline function 'kotlin.text.toFloat' call
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        tmp$ret$0 = toDouble(input);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          tmp0.s1e("Failed to parse type '" + 'float' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    var result = tmp$ret$0;
    var specialFp = this.j19_1.z18_1.c1b_1;
    if (specialFp || isFinite(result))
      return result;
    throwInvalidFloatingPointDecoded(this.l19_1, result);
  };
  protoOf(StreamingJsonDecoder).yq = function () {
    var tmp0 = this.l19_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var input = tmp0.b1g();
      try {
        tmp$ret$0 = toDouble(input);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          tmp0.s1e("Failed to parse type '" + 'double' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    var result = tmp$ret$0;
    var specialFp = this.j19_1.z18_1.c1b_1;
    if (specialFp || isFinite_0(result))
      return result;
    throwInvalidFloatingPointDecoded(this.l19_1, result);
  };
  protoOf(StreamingJsonDecoder).zq = function () {
    var string = this.l19_1.b1g();
    if (!(string.length === 1)) {
      this.l19_1.s1e("Expected single char, but got '" + string + "'");
    }
    return charCodeAt(string, 0);
  };
  protoOf(StreamingJsonDecoder).ar = function () {
    var tmp;
    if (this.p19_1.u1a_1) {
      tmp = this.l19_1.x1h();
    } else {
      tmp = this.l19_1.a1g();
    }
    return tmp;
  };
  protoOf(StreamingJsonDecoder).cr = function (descriptor) {
    return get_isUnsignedNumber(descriptor) ? new JsonDecoderForUnsignedTypes(this.l19_1, this.j19_1) : protoOf(AbstractDecoder).cr.call(this, descriptor);
  };
  protoOf(StreamingJsonDecoder).br = function (enumDescriptor) {
    return getJsonNameIndexOrThrow(enumDescriptor, this.j19_1, this.ar(), ' at path ' + this.l19_1.t19_1.g1f());
  };
  var JsonDecoderForUnsignedTypes$static_init_state;
  function JsonDecoderForUnsignedTypes$static_init() {
    var state = JsonDecoderForUnsignedTypes$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(JsonDecoderForUnsignedTypes);
    }
    JsonDecoderForUnsignedTypes$static_init_state = 0;
    try {
      AbstractDecoder$static_init();
    } catch ($p) {
      var reason = $p;
      JsonDecoderForUnsignedTypes$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function JsonDecoderForUnsignedTypes(lexer, json) {
    JsonDecoderForUnsignedTypes$static_init();
    AbstractDecoder.call(this);
    this.c1i_1 = lexer;
    this.d1i_1 = json.ur();
  }
  protoOf(JsonDecoderForUnsignedTypes).ur = function () {
    return this.d1i_1;
  };
  protoOf(JsonDecoderForUnsignedTypes).wr = function (descriptor) {
    // Inline function 'kotlin.error' call
    var message = 'unsupported';
    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
  };
  protoOf(JsonDecoderForUnsignedTypes).vq = function () {
    var tmp0 = this.c1i_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var input = tmp0.b1g();
      try {
        // Inline function 'kotlin.UInt.toInt' call
        var this_0 = toUInt(input);
        tmp$ret$0 = UInt$__get_data__impl__yvdep0(this_0);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          tmp0.s1e("Failed to parse type '" + 'UInt' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(JsonDecoderForUnsignedTypes).wq = function () {
    var tmp0 = this.c1i_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var input = tmp0.b1g();
      try {
        // Inline function 'kotlin.ULong.toLong' call
        var this_0 = toULong(input);
        tmp$ret$0 = ULong$__get_data__impl__cmi1vp(this_0);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          tmp0.s1e("Failed to parse type '" + 'ULong' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(JsonDecoderForUnsignedTypes).tq = function () {
    var tmp0 = this.c1i_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var input = tmp0.b1g();
      try {
        // Inline function 'kotlin.UByte.toByte' call
        var this_0 = toUByte(input);
        tmp$ret$0 = UByte$__get_data__impl__8eji49(this_0);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          tmp0.s1e("Failed to parse type '" + 'UByte' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(JsonDecoderForUnsignedTypes).uq = function () {
    var tmp0 = this.c1i_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var input = tmp0.b1g();
      try {
        // Inline function 'kotlin.UShort.toShort' call
        var this_0 = toUShort(input);
        tmp$ret$0 = UShort$__get_data__impl__lsr6bz(this_0);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          tmp0.s1e("Failed to parse type '" + 'UShort' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  function get_unsignedNumberDescriptors() {
    _init_properties_StreamingJsonEncoder_kt__pn1bsi();
    return unsignedNumberDescriptors;
  }
  var unsignedNumberDescriptors;
  function StreamingJsonEncoder$StreamingJsonEncoder_init_$Init$(output, json, mode, modeReuseCache, $this) {
    StreamingJsonEncoder.call($this, Composer_0(output, json), json, mode, modeReuseCache);
    return $this;
  }
  function StreamingJsonEncoder$StreamingJsonEncoder_init_$Create$(output, json, mode, modeReuseCache) {
    return StreamingJsonEncoder$StreamingJsonEncoder_init_$Init$(output, json, mode, modeReuseCache, objectCreate(protoOf(StreamingJsonEncoder)));
  }
  function StreamingJsonEncoder$encodeTypeInfo($this, discriminator, serialName) {
    $this.j1f_1.m1d();
    $this.js(discriminator);
    $this.j1f_1.p1d(Char$__init__impl__fq95zl(58));
    $this.j1f_1.o1d();
    $this.js(serialName);
  }
  function StreamingJsonEncoder(composer, json, mode, modeReuseCache) {
    AbstractEncoder.call(this);
    this.j1f_1 = composer;
    this.k1f_1 = json;
    this.l1f_1 = mode;
    this.m1f_1 = modeReuseCache;
    this.n1f_1 = this.k1f_1.ur();
    this.o1f_1 = this.k1f_1.z18_1;
    this.p1f_1 = false;
    this.q1f_1 = null;
    this.r1f_1 = null;
    var i = this.l1f_1.a1_1;
    if (!(this.m1f_1 == null)) {
      if (!(this.m1f_1[i] === null) || !(this.m1f_1[i] === this)) {
        this.m1f_1[i] = this;
      }
    }
  }
  protoOf(StreamingJsonEncoder).l1b = function () {
    return this.k1f_1;
  };
  protoOf(StreamingJsonEncoder).ur = function () {
    return this.n1f_1;
  };
  protoOf(StreamingJsonEncoder).u1c = function (element) {
    var tmp;
    if (!(this.q1f_1 == null)) {
      tmp = !(element instanceof JsonObject);
    } else {
      tmp = false;
    }
    if (tmp) {
      throwJsonElementPolymorphicException(this.r1f_1, element);
    }
    this.xs(JsonElementSerializer$getInstance(), element);
  };
  protoOf(StreamingJsonEncoder).ct = function (descriptor, index) {
    return this.o1f_1.s1a_1;
  };
  protoOf(StreamingJsonEncoder).xs = function (serializer, value) {
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.encodePolymorphically' call
      if (this.l1b().z18_1.a1b_1) {
        serializer.eo(this, value);
        break $l$block;
      }
      var isPolymorphicSerializer = serializer instanceof AbstractPolymorphicSerializer;
      var tmp;
      if (isPolymorphicSerializer) {
        tmp = !this.l1b().z18_1.i1b_1.equals(ClassDiscriminatorMode$NONE$getInstance());
      } else {
        switch (this.l1b().z18_1.i1b_1.a1_1) {
          case 0:
          case 2:
            var tmp_0 = false;
            break;
          case 1:
            // Inline function 'kotlin.let' call

            var it = serializer.do().mp();
            tmp_0 = equals(it, StructureKind$CLASS$getInstance()) || equals(it, StructureKind$OBJECT$getInstance());
            break;
          default:
            noWhenBranchMatchedException();
            break;
        }
        tmp = tmp_0;
      }
      var needDiscriminator = tmp;
      var baseClassDiscriminator = needDiscriminator ? classDiscriminator(serializer.do(), this.l1b()) : null;
      var tmp_1;
      if (isPolymorphicSerializer) {
        var casted = serializer instanceof AbstractPolymorphicSerializer ? serializer : THROW_CCE();
        $l$block_0: {
          // Inline function 'kotlin.requireNotNull' call
          if (value == null) {
            var message = 'Value for serializer ' + toString(serializer.do()) + ' should always be non-null. Please report issue to the kotlinx.serialization tracker.';
            throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
          } else {
            break $l$block_0;
          }
        }
        var actual = findPolymorphicSerializer_0(casted, this, value);
        tmp_1 = isInterface(actual, SerializationStrategy) ? actual : THROW_CCE();
      } else {
        tmp_1 = serializer;
      }
      var actualSerializer = tmp_1;
      if (!(baseClassDiscriminator == null)) {
        access$checkEncodingConflicts$tPolymorphicKt(this.l1b(), serializer, actualSerializer, baseClassDiscriminator);
        checkKind(actualSerializer.do().mp());
        var serialName = actualSerializer.do().lp();
        this.q1f_1 = baseClassDiscriminator;
        this.r1f_1 = serialName;
      }
      actualSerializer.eo(this, value);
    }
  };
  protoOf(StreamingJsonEncoder).fr = function (descriptor) {
    var newMode = modeFor(this.k1f_1, descriptor);
    if (!(newMode.j1h_1 === Char$__init__impl__fq95zl(0))) {
      this.j1f_1.p1d(newMode.j1h_1);
      this.j1f_1.k1d();
    }
    var discriminator = this.q1f_1;
    if (!(discriminator == null)) {
      var tmp0_elvis_lhs = this.r1f_1;
      StreamingJsonEncoder$encodeTypeInfo(this, discriminator, tmp0_elvis_lhs == null ? descriptor.lp() : tmp0_elvis_lhs);
      this.q1f_1 = null;
      this.r1f_1 = null;
    }
    if (this.l1f_1.equals(newMode)) {
      return this;
    }
    var tmp1_safe_receiver = this.m1f_1;
    var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : tmp1_safe_receiver[newMode.a1_1];
    return tmp2_elvis_lhs == null ? new StreamingJsonEncoder(this.j1f_1, this.k1f_1, newMode, this.m1f_1) : tmp2_elvis_lhs;
  };
  protoOf(StreamingJsonEncoder).gr = function (descriptor) {
    if (!(this.l1f_1.k1h_1 === Char$__init__impl__fq95zl(0))) {
      this.j1f_1.l1d();
      this.j1f_1.n1d();
      this.j1f_1.p1d(this.l1f_1.k1h_1);
    }
  };
  protoOf(StreamingJsonEncoder).yr = function (descriptor, index) {
    switch (this.l1f_1.a1_1) {
      case 1:
        if (!this.j1f_1.j1d_1) {
          this.j1f_1.p1d(Char$__init__impl__fq95zl(44));
        }

        this.j1f_1.m1d();
        break;
      case 2:
        if (!this.j1f_1.j1d_1) {
          var tmp;
          if ((index % 2 | 0) === 0) {
            this.j1f_1.p1d(Char$__init__impl__fq95zl(44));
            this.j1f_1.m1d();
            tmp = true;
          } else {
            this.j1f_1.p1d(Char$__init__impl__fq95zl(58));
            this.j1f_1.o1d();
            tmp = false;
          }
          this.p1f_1 = tmp;
        } else {
          this.p1f_1 = true;
          this.j1f_1.m1d();
        }

        break;
      case 3:
        if (index === 0)
          this.p1f_1 = true;
        if (index === 1) {
          this.j1f_1.p1d(Char$__init__impl__fq95zl(44));
          this.j1f_1.o1d();
          this.p1f_1 = false;
        }

        break;
      default:
        if (!this.j1f_1.j1d_1) {
          this.j1f_1.p1d(Char$__init__impl__fq95zl(44));
        }

        this.j1f_1.m1d();
        this.js(getJsonElementName(descriptor, this.k1f_1, index));
        this.j1f_1.p1d(Char$__init__impl__fq95zl(58));
        this.j1f_1.o1d();
        break;
    }
    return true;
  };
  protoOf(StreamingJsonEncoder).ys = function (descriptor, index, serializer, value) {
    if (!(value == null) || this.o1f_1.x1a_1) {
      protoOf(AbstractEncoder).ys.call(this, descriptor, index, serializer, value);
    }
  };
  protoOf(StreamingJsonEncoder).ls = function (descriptor) {
    var tmp;
    if (get_isUnsignedNumber(descriptor)) {
      // Inline function 'kotlinx.serialization.json.internal.StreamingJsonEncoder.composerAs' call
      var tmp_0;
      if (this.j1f_1 instanceof ComposerForUnsignedNumbers) {
        tmp_0 = this.j1f_1;
      } else {
        var tmp0 = this.j1f_1.i1d_1;
        var p1 = this.p1f_1;
        tmp_0 = new ComposerForUnsignedNumbers(tmp0, p1);
      }
      var tmp$ret$0 = tmp_0;
      tmp = new StreamingJsonEncoder(tmp$ret$0, this.k1f_1, this.l1f_1, null);
    } else if (get_isUnquotedLiteral(descriptor)) {
      // Inline function 'kotlinx.serialization.json.internal.StreamingJsonEncoder.composerAs' call
      var tmp_1;
      if (this.j1f_1 instanceof ComposerForUnquotedLiterals) {
        tmp_1 = this.j1f_1;
      } else {
        var tmp0_0 = this.j1f_1.i1d_1;
        var p1_0 = this.p1f_1;
        tmp_1 = new ComposerForUnquotedLiterals(tmp0_0, p1_0);
      }
      var tmp$ret$2 = tmp_1;
      tmp = new StreamingJsonEncoder(tmp$ret$2, this.k1f_1, this.l1f_1, null);
    } else if (!(this.q1f_1 == null)) {
      // Inline function 'kotlin.apply' call
      this.r1f_1 = descriptor.lp();
      tmp = this;
    } else {
      tmp = protoOf(AbstractEncoder).ls.call(this, descriptor);
    }
    return tmp;
  };
  protoOf(StreamingJsonEncoder).as = function () {
    this.j1f_1.r1d('null');
  };
  protoOf(StreamingJsonEncoder).bs = function (value) {
    if (this.p1f_1) {
      this.js(value.toString());
    } else {
      this.j1f_1.a1e(value);
    }
  };
  protoOf(StreamingJsonEncoder).cs = function (value) {
    if (this.p1f_1) {
      this.js(value.toString());
    } else {
      this.j1f_1.v1d(value);
    }
  };
  protoOf(StreamingJsonEncoder).ds = function (value) {
    if (this.p1f_1) {
      this.js(value.toString());
    } else {
      this.j1f_1.x1d(value);
    }
  };
  protoOf(StreamingJsonEncoder).es = function (value) {
    if (this.p1f_1) {
      this.js(value.toString());
    } else {
      this.j1f_1.y1d(value);
    }
  };
  protoOf(StreamingJsonEncoder).fs = function (value) {
    if (this.p1f_1) {
      this.js(value.toString());
    } else {
      this.j1f_1.z1d(value);
    }
  };
  protoOf(StreamingJsonEncoder).gs = function (value) {
    if (this.p1f_1) {
      this.js(value.toString());
    } else {
      this.j1f_1.t1d(value);
    }
    if (!this.o1f_1.c1b_1 && !isFinite(value)) {
      throw InvalidFloatingPointEncoded(value);
    }
  };
  protoOf(StreamingJsonEncoder).hs = function (value) {
    if (this.p1f_1) {
      this.js(value.toString());
    } else {
      this.j1f_1.u1d(value);
    }
    if (!this.o1f_1.c1b_1 && !isFinite_0(value)) {
      throw InvalidFloatingPointEncoded(value);
    }
  };
  protoOf(StreamingJsonEncoder).is = function (value) {
    this.js(toString_1(value));
  };
  protoOf(StreamingJsonEncoder).js = function (value) {
    return this.j1f_1.b1e(value);
  };
  protoOf(StreamingJsonEncoder).ks = function (enumDescriptor, index) {
    this.js(enumDescriptor.qp(index));
  };
  function get_isUnsignedNumber(_this__u8e3s4) {
    _init_properties_StreamingJsonEncoder_kt__pn1bsi();
    return _this__u8e3s4.np() && get_unsignedNumberDescriptors().i2(_this__u8e3s4);
  }
  function get_isUnquotedLiteral(_this__u8e3s4) {
    _init_properties_StreamingJsonEncoder_kt__pn1bsi();
    return _this__u8e3s4.np() && equals(_this__u8e3s4, get_jsonUnquotedLiteralDescriptor());
  }
  var properties_initialized_StreamingJsonEncoder_kt_6ifwwk;
  function _init_properties_StreamingJsonEncoder_kt__pn1bsi() {
    var state = properties_initialized_StreamingJsonEncoder_kt_6ifwwk;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_StreamingJsonEncoder_kt_6ifwwk = 0;
    try {
      unsignedNumberDescriptors = setOf([serializer_1(UInt$Companion$getInstance()).do(), serializer_0(ULong$Companion$getInstance()).do(), serializer_2(UByte$Companion$getInstance()).do(), serializer_3(UShort$Companion$getInstance()).do()]);
    } catch ($p) {
      var reason = $p;
      properties_initialized_StreamingJsonEncoder_kt_6ifwwk = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_ESCAPE_STRINGS() {
    _init_properties_StringOps_kt__fcy1db();
    return ESCAPE_STRINGS;
  }
  var ESCAPE_STRINGS;
  var ESCAPE_MARKERS;
  function printQuoted(_this__u8e3s4, value) {
    _init_properties_StringOps_kt__fcy1db();
    _this__u8e3s4.s(Char$__init__impl__fq95zl(34));
    var lastPos = 0;
    var inductionVariable = 0;
    var last = value.length;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.code' call
        var this_0 = charCodeAt(value, i);
        var c = Char$toInt_impl_972ymf(this_0);
        if (c < get_ESCAPE_STRINGS().length && !(get_ESCAPE_STRINGS()[c] == null)) {
          _this__u8e3s4.ec(value, lastPos, i);
          _this__u8e3s4.q(get_ESCAPE_STRINGS()[c]);
          lastPos = i + 1 | 0;
        }
      }
       while (inductionVariable < last);
    if (!(lastPos === 0)) {
      _this__u8e3s4.ec(value, lastPos, value.length);
    } else {
      _this__u8e3s4.q(value);
    }
    _this__u8e3s4.s(Char$__init__impl__fq95zl(34));
  }
  function toBooleanStrictOrNull_0(_this__u8e3s4) {
    _init_properties_StringOps_kt__fcy1db();
    return equals_0(_this__u8e3s4, 'true', true) ? true : equals_0(_this__u8e3s4, 'false', true) ? false : null;
  }
  function toHexChar(i) {
    _init_properties_StringOps_kt__fcy1db();
    var d = i & 15;
    var tmp;
    if (d < 10) {
      // Inline function 'kotlin.code' call
      var this_0 = Char$__init__impl__fq95zl(48);
      var tmp$ret$0 = Char$toInt_impl_972ymf(this_0);
      tmp = numberToChar(d + tmp$ret$0 | 0);
    } else {
      var tmp_0 = d - 10 | 0;
      // Inline function 'kotlin.code' call
      var this_1 = Char$__init__impl__fq95zl(97);
      var tmp$ret$1 = Char$toInt_impl_972ymf(this_1);
      tmp = numberToChar(tmp_0 + tmp$ret$1 | 0);
    }
    return tmp;
  }
  var properties_initialized_StringOps_kt_wzaea7;
  function _init_properties_StringOps_kt__fcy1db() {
    var state = properties_initialized_StringOps_kt_wzaea7;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_StringOps_kt_wzaea7 = 0;
    try {
      // Inline function 'kotlin.arrayOfNulls' call
      // Inline function 'kotlin.apply' call
      var this_0 = Array(93);
      var inductionVariable = 0;
      if (inductionVariable <= 31)
        do {
          var c = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var c1 = toHexChar(c >> 12);
          var c2 = toHexChar(c >> 8);
          var c3 = toHexChar(c >> 4);
          var c4 = toHexChar(c);
          this_0[c] = '\\u' + toString_1(c1) + toString_1(c2) + toString_1(c3) + toString_1(c4);
        }
         while (inductionVariable <= 31);
      // Inline function 'kotlin.code' call
      var this_1 = Char$__init__impl__fq95zl(34);
      this_0[Char$toInt_impl_972ymf(this_1)] = '\\"';
      // Inline function 'kotlin.code' call
      var this_2 = Char$__init__impl__fq95zl(92);
      this_0[Char$toInt_impl_972ymf(this_2)] = '\\\\';
      // Inline function 'kotlin.code' call
      var this_3 = Char$__init__impl__fq95zl(9);
      this_0[Char$toInt_impl_972ymf(this_3)] = '\\t';
      // Inline function 'kotlin.code' call
      var this_4 = Char$__init__impl__fq95zl(8);
      this_0[Char$toInt_impl_972ymf(this_4)] = '\\b';
      // Inline function 'kotlin.code' call
      var this_5 = Char$__init__impl__fq95zl(10);
      this_0[Char$toInt_impl_972ymf(this_5)] = '\\n';
      // Inline function 'kotlin.code' call
      var this_6 = Char$__init__impl__fq95zl(13);
      this_0[Char$toInt_impl_972ymf(this_6)] = '\\r';
      this_0[12] = '\\f';
      ESCAPE_STRINGS = this_0;
      // Inline function 'kotlin.apply' call
      var this_7 = new Int8Array(128);
      var inductionVariable_0 = 0;
      if (inductionVariable_0 <= 31)
        do {
          var c_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          this_7[c_0] = 1;
        }
         while (inductionVariable_0 <= 31);
      // Inline function 'kotlin.code' call
      var this_8 = Char$__init__impl__fq95zl(34);
      var tmp = Char$toInt_impl_972ymf(this_8);
      // Inline function 'kotlin.code' call
      var this_9 = Char$__init__impl__fq95zl(34);
      var tmp$ret$3 = Char$toInt_impl_972ymf(this_9);
      this_7[tmp] = toByte(tmp$ret$3);
      // Inline function 'kotlin.code' call
      var this_10 = Char$__init__impl__fq95zl(92);
      var tmp_0 = Char$toInt_impl_972ymf(this_10);
      // Inline function 'kotlin.code' call
      var this_11 = Char$__init__impl__fq95zl(92);
      var tmp$ret$5 = Char$toInt_impl_972ymf(this_11);
      this_7[tmp_0] = toByte(tmp$ret$5);
      // Inline function 'kotlin.code' call
      var this_12 = Char$__init__impl__fq95zl(9);
      var tmp_1 = Char$toInt_impl_972ymf(this_12);
      // Inline function 'kotlin.code' call
      var this_13 = Char$__init__impl__fq95zl(116);
      var tmp$ret$7 = Char$toInt_impl_972ymf(this_13);
      this_7[tmp_1] = toByte(tmp$ret$7);
      // Inline function 'kotlin.code' call
      var this_14 = Char$__init__impl__fq95zl(8);
      var tmp_2 = Char$toInt_impl_972ymf(this_14);
      // Inline function 'kotlin.code' call
      var this_15 = Char$__init__impl__fq95zl(98);
      var tmp$ret$9 = Char$toInt_impl_972ymf(this_15);
      this_7[tmp_2] = toByte(tmp$ret$9);
      // Inline function 'kotlin.code' call
      var this_16 = Char$__init__impl__fq95zl(10);
      var tmp_3 = Char$toInt_impl_972ymf(this_16);
      // Inline function 'kotlin.code' call
      var this_17 = Char$__init__impl__fq95zl(110);
      var tmp$ret$11 = Char$toInt_impl_972ymf(this_17);
      this_7[tmp_3] = toByte(tmp$ret$11);
      // Inline function 'kotlin.code' call
      var this_18 = Char$__init__impl__fq95zl(13);
      var tmp_4 = Char$toInt_impl_972ymf(this_18);
      // Inline function 'kotlin.code' call
      var this_19 = Char$__init__impl__fq95zl(114);
      var tmp$ret$13 = Char$toInt_impl_972ymf(this_19);
      this_7[tmp_4] = toByte(tmp$ret$13);
      // Inline function 'kotlin.code' call
      var this_20 = Char$__init__impl__fq95zl(102);
      var tmp$ret$14 = Char$toInt_impl_972ymf(this_20);
      this_7[12] = toByte(tmp$ret$14);
      ESCAPE_MARKERS = this_7;
    } catch ($p) {
      var reason = $p;
      properties_initialized_StringOps_kt_wzaea7 = 2;
      staticInitializationFailure(reason);
    }
  }
  function readJson(json, element, deserializer, previousDecoder) {
    previousDecoder = previousDecoder === VOID ? null : previousDecoder;
    var tmp0_safe_receiver = !(previousDecoder == null) && isInterface(previousDecoder, PolymorphicJsonDecoder) ? previousDecoder : null;
    var discriminator = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.m1h();
    var tmp;
    if (element instanceof JsonObject) {
      tmp = new JsonTreeDecoder(json, element, deserializer.do(), discriminator);
    } else {
      if (element instanceof JsonArray) {
        tmp = new JsonTreeListDecoder(json, element);
      } else {
        var tmp_0;
        if (element instanceof JsonLiteral) {
          tmp_0 = true;
        } else {
          tmp_0 = equals(element, JsonNull$getInstance());
        }
        if (tmp_0) {
          tmp = new JsonPrimitiveDecoder(json, element instanceof JsonPrimitive ? element : THROW_CCE());
        } else {
          noWhenBranchMatchedException();
        }
      }
    }
    var input = tmp;
    return input.er(deserializer);
  }
  function readPolymorphicJson(_this__u8e3s4, discriminator, element, deserializer) {
    var descriptor = deserializer.do();
    return (new JsonTreeDecoder(_this__u8e3s4, element, descriptor, discriminator, descriptor)).er(deserializer);
  }
  var AbstractJsonTreeDecoder$static_init_state;
  function AbstractJsonTreeDecoder$static_init() {
    var state = AbstractJsonTreeDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(AbstractJsonTreeDecoder);
    }
    AbstractJsonTreeDecoder$static_init_state = 0;
    try {
      NamedValueDecoder$static_init();
    } catch ($p) {
      var reason = $p;
      AbstractJsonTreeDecoder$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function AbstractJsonTreeDecoder$unparsedPrimitive($this, literal, primitive, tag) {
    var type = startsWith(primitive, 'i') ? 'an ' + primitive : 'a ' + primitive;
    var tmp2 = "Failed to parse literal '" + literal.toString() + "' as " + type + ' value';
    // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
    var path = $this.k1i(tag);
    var tmp;
    if ($this.l1b().z18_1.j1b_1) {
      var tmp$ret$3 = toString($this.l1i());
      tmp = toString(minify(tmp$ret$3));
    } else {
      tmp = null;
    }
    var inputValue = tmp;
    throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
  }
  function AbstractJsonTreeDecoder(json, value, polymorphicDiscriminator) {
    polymorphicDiscriminator = polymorphicDiscriminator === VOID ? null : polymorphicDiscriminator;
    AbstractJsonTreeDecoder$static_init();
    NamedValueDecoder.call(this);
    this.g1i_1 = json;
    this.h1i_1 = value;
    this.i1i_1 = polymorphicDiscriminator;
    this.j1i_1 = this.l1b().z18_1;
  }
  protoOf(AbstractJsonTreeDecoder).l1b = function () {
    return this.g1i_1;
  };
  protoOf(AbstractJsonTreeDecoder).n1 = function () {
    return this.h1i_1;
  };
  protoOf(AbstractJsonTreeDecoder).ur = function () {
    return this.l1b().ur();
  };
  protoOf(AbstractJsonTreeDecoder).m1h = function () {
    return this.i1i_1;
  };
  protoOf(AbstractJsonTreeDecoder).l1i = function () {
    var tmp0_safe_receiver = this.c15();
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = this.m1i(tmp0_safe_receiver);
    }
    var tmp1_elvis_lhs = tmp;
    return tmp1_elvis_lhs == null ? this.n1() : tmp1_elvis_lhs;
  };
  protoOf(AbstractJsonTreeDecoder).k1i = function (currentTag) {
    return this.e15() + ('.' + currentTag);
  };
  protoOf(AbstractJsonTreeDecoder).m1b = function () {
    return this.l1i();
  };
  protoOf(AbstractJsonTreeDecoder).er = function (deserializer) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.decodeSerializableValuePolymorphic' call
      var tmp;
      if (!(deserializer instanceof AbstractPolymorphicSerializer)) {
        tmp = true;
      } else {
        tmp = this.l1b().z18_1.a1b_1;
      }
      if (tmp) {
        tmp$ret$0 = deserializer.fo(this);
        break $l$block;
      }
      var discriminator = classDiscriminator(deserializer.do(), this.l1b());
      var tmp2 = this.m1b();
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var serialName = deserializer.do().lp();
      if (!(tmp2 instanceof JsonObject)) {
        var tmp2_0 = 'Expected ' + getKClass(JsonObject).o() + ', but had ' + getKClassFromExpression(tmp2).o() + ' as the serialized body of ' + serialName;
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.e15();
        var tmp_0;
        if (this.l1b().z18_1.j1b_1) {
          var tmp$ret$6 = toString(tmp2);
          tmp_0 = toString(minify(tmp$ret$6));
        } else {
          tmp_0 = null;
        }
        var inputValue = tmp_0;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_0, path, null, inputValue), tmp2_0, -1, path, inputValue, null);
      }
      var jsonTree = tmp2;
      var tmp0_safe_receiver = jsonTree.u1b(discriminator);
      var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : get_jsonPrimitive(tmp0_safe_receiver);
      var type = tmp1_safe_receiver == null ? null : get_contentOrNull(tmp1_safe_receiver);
      var tmp_1;
      try {
        tmp_1 = findPolymorphicSerializer(deserializer, this, type);
      } catch ($p) {
        if ($p instanceof SerializationException) {
          var it = $p;
          // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
          var shortMessage = ensureNotNull(it.message);
          var tmp_2;
          if (this.l1b().z18_1.j1b_1) {
            var tmp$ret$10 = jsonTree.toString();
            tmp_2 = toString(minify(tmp$ret$10));
          } else {
            tmp_2 = null;
          }
          var inputValue_0 = tmp_2;
          throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, shortMessage, null, null, inputValue_0), shortMessage, -1, null, inputValue_0, null);
        } else {
          throw $p;
        }
      }
      var tmp_3 = tmp_1;
      var actualSerializer = isInterface(tmp_3, DeserializationStrategy) ? tmp_3 : THROW_CCE();
      tmp$ret$0 = readPolymorphicJson(this.l1b(), discriminator, jsonTree, actualSerializer);
    }
    return tmp$ret$0;
  };
  protoOf(AbstractJsonTreeDecoder).d15 = function (parentName, childName) {
    return childName;
  };
  protoOf(AbstractJsonTreeDecoder).fr = function (descriptor) {
    var currentObject = this.l1i();
    var tmp0_subject = descriptor.mp();
    var tmp;
    var tmp_0;
    if (equals(tmp0_subject, StructureKind$LIST$getInstance())) {
      tmp_0 = true;
    } else {
      tmp_0 = tmp0_subject instanceof PolymorphicKind;
    }
    if (tmp_0) {
      var tmp_1 = this.l1b();
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var serialName = descriptor.lp();
      if (!(currentObject instanceof JsonArray)) {
        var tmp2 = 'Expected ' + getKClass(JsonArray).o() + ', but had ' + getKClassFromExpression(currentObject).o() + ' as the serialized body of ' + serialName;
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.e15();
        var tmp_2;
        if (this.l1b().z18_1.j1b_1) {
          var tmp$ret$6 = toString(currentObject);
          tmp_2 = toString(minify(tmp$ret$6));
        } else {
          tmp_2 = null;
        }
        var inputValue = tmp_2;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      tmp = new JsonTreeListDecoder(tmp_1, currentObject);
    } else {
      if (equals(tmp0_subject, StructureKind$MAP$getInstance())) {
        // Inline function 'kotlinx.serialization.json.internal.selectMapMode' call
        var this_0 = this.l1b();
        var keyDescriptor = carrierDescriptor(descriptor.tp(0), this_0.ur());
        var keyKind = keyDescriptor.mp();
        var tmp_3;
        var tmp_4;
        if (keyKind instanceof PrimitiveKind) {
          tmp_4 = true;
        } else {
          tmp_4 = equals(keyKind, SerialKind$ENUM$getInstance());
        }
        if (tmp_4) {
          var tmp_5 = this.l1b();
          // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
          // Inline function 'kotlinx.serialization.json.internal.cast' call
          var serialName_0 = descriptor.lp();
          if (!(currentObject instanceof JsonObject)) {
            var tmp2_0 = 'Expected ' + getKClass(JsonObject).o() + ', but had ' + getKClassFromExpression(currentObject).o() + ' as the serialized body of ' + serialName_0;
            // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
            var path_0 = this.e15();
            var tmp_6;
            if (this.l1b().z18_1.j1b_1) {
              var tmp$ret$15 = toString(currentObject);
              tmp_6 = toString(minify(tmp$ret$15));
            } else {
              tmp_6 = null;
            }
            var inputValue_0 = tmp_6;
            throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_0, path_0, null, inputValue_0), tmp2_0, -1, path_0, inputValue_0, null);
          }
          tmp_3 = new JsonTreeMapDecoder(tmp_5, currentObject, descriptor);
        } else {
          if (this_0.z18_1.v1a_1) {
            var tmp_7 = this.l1b();
            // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
            // Inline function 'kotlinx.serialization.json.internal.cast' call
            var serialName_1 = descriptor.lp();
            if (!(currentObject instanceof JsonArray)) {
              var tmp2_1 = 'Expected ' + getKClass(JsonArray).o() + ', but had ' + getKClassFromExpression(currentObject).o() + ' as the serialized body of ' + serialName_1;
              // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
              var path_1 = this.e15();
              var tmp_8;
              if (this.l1b().z18_1.j1b_1) {
                var tmp$ret$23 = toString(currentObject);
                tmp_8 = toString(minify(tmp$ret$23));
              } else {
                tmp_8 = null;
              }
              var inputValue_1 = tmp_8;
              throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_1, path_1, null, inputValue_1), tmp2_1, -1, path_1, inputValue_1, null);
            }
            tmp_3 = new JsonTreeListDecoder(tmp_7, currentObject);
          } else {
            throw InvalidKeyKindException(keyDescriptor);
          }
        }
        tmp = tmp_3;
      } else {
        var tmp_9 = this.l1b();
        // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
        // Inline function 'kotlinx.serialization.json.internal.cast' call
        var serialName_2 = descriptor.lp();
        if (!(currentObject instanceof JsonObject)) {
          var tmp2_2 = 'Expected ' + getKClass(JsonObject).o() + ', but had ' + getKClassFromExpression(currentObject).o() + ' as the serialized body of ' + serialName_2;
          // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
          var path_2 = this.e15();
          var tmp_10;
          if (this.l1b().z18_1.j1b_1) {
            var tmp$ret$30 = toString(currentObject);
            tmp_10 = toString(minify(tmp$ret$30));
          } else {
            tmp_10 = null;
          }
          var inputValue_2 = tmp_10;
          throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_2, path_2, null, inputValue_2), tmp2_2, -1, path_2, inputValue_2, null);
        }
        tmp = new JsonTreeDecoder(tmp_9, currentObject, descriptor, this.i1i_1);
      }
    }
    return tmp;
  };
  protoOf(AbstractJsonTreeDecoder).gr = function (descriptor) {
  };
  protoOf(AbstractJsonTreeDecoder).qq = function () {
    return !(this.l1i() instanceof JsonNull);
  };
  protoOf(AbstractJsonTreeDecoder).n1i = function (tag, enumDescriptor) {
    var tmp = this.l1b();
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
    var tmp2 = this.m1i(tag);
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
    // Inline function 'kotlinx.serialization.json.internal.cast' call
    var serialName = enumDescriptor.lp();
    if (!(tmp2 instanceof JsonPrimitive)) {
      var tmp2_0 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(tmp2).o() + ' as the serialized body of ' + serialName;
      // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
      var path = this.k1i(tag);
      var tmp_0;
      if (this.l1b().z18_1.j1b_1) {
        var tmp$ret$7 = toString(tmp2);
        tmp_0 = toString(minify(tmp$ret$7));
      } else {
        tmp_0 = null;
      }
      var inputValue = tmp_0;
      throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_0, path, null, inputValue), tmp2_0, -1, path, inputValue, null);
    }
    return getJsonNameIndexOrThrow(enumDescriptor, tmp, tmp2.p1b());
  };
  protoOf(AbstractJsonTreeDecoder).q15 = function (tag, enumDescriptor) {
    var tmp = ensureNotNull(tag);
    return this.n1i(typeof tmp === 'string' ? tmp : THROW_CCE(), enumDescriptor);
  };
  protoOf(AbstractJsonTreeDecoder).o1i = function (tag) {
    return !(this.m1i(tag) === JsonNull$getInstance());
  };
  protoOf(AbstractJsonTreeDecoder).g15 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.o1i(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).p1i = function (tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.m1i(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'boolean';
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.k1i(tag);
        var tmp;
        if (this.l1b().z18_1.j1b_1) {
          var tmp$ret$7 = toString(value);
          tmp = toString(minify(tmp$ret$7));
        } else {
          tmp = null;
        }
        var inputValue = tmp;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      var literal = value;
      try {
        var tmp0_elvis_lhs = get_booleanOrNull(literal);
        var tmp_0;
        if (tmp0_elvis_lhs == null) {
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'boolean', tag);
        } else {
          tmp_0 = tmp0_elvis_lhs;
        }
        tmp$ret$0 = tmp_0;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'boolean', tag);
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(AbstractJsonTreeDecoder).h15 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.p1i(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).q1i = function (tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.m1i(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'byte';
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.k1i(tag);
        var tmp;
        if (this.l1b().z18_1.j1b_1) {
          var tmp$ret$7 = toString(value);
          tmp = toString(minify(tmp$ret$7));
        } else {
          tmp = null;
        }
        var inputValue = tmp;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      var literal = value;
      try {
        var result = parseLongImpl(literal);
        var tmp_0;
        // Inline function 'kotlin.ranges.contains' call
        var this_0 = numberRangeToNumber(-128, 127);
        if (contains(isInterface(this_0, ClosedRange) ? this_0 : THROW_CCE(), result)) {
          tmp_0 = convertToByte(result);
        } else {
          tmp_0 = null;
        }
        var tmp0_elvis_lhs = tmp_0;
        var tmp_1;
        if (tmp0_elvis_lhs == null) {
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'byte', tag);
        } else {
          tmp_1 = tmp0_elvis_lhs;
        }
        tmp$ret$0 = tmp_1;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'byte', tag);
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(AbstractJsonTreeDecoder).i15 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.q1i(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).r1i = function (tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.m1i(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'short';
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.k1i(tag);
        var tmp;
        if (this.l1b().z18_1.j1b_1) {
          var tmp$ret$7 = toString(value);
          tmp = toString(minify(tmp$ret$7));
        } else {
          tmp = null;
        }
        var inputValue = tmp;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      var literal = value;
      try {
        var result = parseLongImpl(literal);
        var tmp_0;
        // Inline function 'kotlin.ranges.contains' call
        var this_0 = numberRangeToNumber(-32768, 32767);
        if (contains(isInterface(this_0, ClosedRange) ? this_0 : THROW_CCE(), result)) {
          tmp_0 = convertToShort(result);
        } else {
          tmp_0 = null;
        }
        var tmp0_elvis_lhs = tmp_0;
        var tmp_1;
        if (tmp0_elvis_lhs == null) {
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'short', tag);
        } else {
          tmp_1 = tmp0_elvis_lhs;
        }
        tmp$ret$0 = tmp_1;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'short', tag);
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(AbstractJsonTreeDecoder).j15 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.r1i(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).s1i = function (tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.m1i(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'int';
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.k1i(tag);
        var tmp;
        if (this.l1b().z18_1.j1b_1) {
          var tmp$ret$7 = toString(value);
          tmp = toString(minify(tmp$ret$7));
        } else {
          tmp = null;
        }
        var inputValue = tmp;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      var literal = value;
      try {
        var result = parseLongImpl(literal);
        var tmp_0;
        // Inline function 'kotlin.ranges.contains' call
        var this_0 = numberRangeToNumber(-2147483648, 2147483647);
        if (contains(isInterface(this_0, ClosedRange) ? this_0 : THROW_CCE(), result)) {
          tmp_0 = convertToInt(result);
        } else {
          tmp_0 = null;
        }
        var tmp0_elvis_lhs = tmp_0;
        var tmp_1;
        if (tmp0_elvis_lhs == null) {
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'int', tag);
        } else {
          tmp_1 = tmp0_elvis_lhs;
        }
        tmp$ret$0 = tmp_1;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'int', tag);
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(AbstractJsonTreeDecoder).k15 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.s1i(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).t1i = function (tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.m1i(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'long';
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.k1i(tag);
        var tmp;
        if (this.l1b().z18_1.j1b_1) {
          var tmp$ret$7 = toString(value);
          tmp = toString(minify(tmp$ret$7));
        } else {
          tmp = null;
        }
        var inputValue = tmp;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      var literal = value;
      try {
        var tmp0_elvis_lhs = parseLongImpl(literal);
        var tmp_0;
        if (tmp0_elvis_lhs == null) {
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'long', tag);
        } else {
          tmp_0 = tmp0_elvis_lhs;
        }
        tmp$ret$0 = tmp_0;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'long', tag);
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(AbstractJsonTreeDecoder).l15 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.t1i(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).u1i = function (tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.m1i(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'float';
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.k1i(tag);
        var tmp;
        if (this.l1b().z18_1.j1b_1) {
          var tmp$ret$7 = toString(value);
          tmp = toString(minify(tmp$ret$7));
        } else {
          tmp = null;
        }
        var inputValue = tmp;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      var literal = value;
      try {
        var tmp0_elvis_lhs = get_float(literal);
        var tmp_0;
        if (tmp0_elvis_lhs == null) {
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'float', tag);
        } else {
          tmp_0 = tmp0_elvis_lhs;
        }
        tmp$ret$0 = tmp_0;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'float', tag);
        } else {
          throw $p;
        }
      }
    }
    var result = tmp$ret$0;
    var specialFp = this.l1b().z18_1.c1b_1;
    if (specialFp || isFinite(result))
      return result;
    // Inline function 'kotlinx.serialization.json.internal.InvalidFloatingPointDecoded' call
    var tmp2_0 = access$nonFiniteFpMessage$tJsonExceptionsKt(result, tag);
    // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
    var hint = "It is possible to deserialize them using 'JsonBuilder.allowSpecialFloatingPointValues = true'";
    var tmp_1;
    if (this.l1b().z18_1.j1b_1) {
      var tmp$ret$13 = toString(this.l1i());
      tmp_1 = toString(minify(tmp$ret$13));
    } else {
      tmp_1 = null;
    }
    var inputValue_0 = tmp_1;
    throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_0, null, hint, inputValue_0), tmp2_0, -1, null, inputValue_0, hint);
  };
  protoOf(AbstractJsonTreeDecoder).m15 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.u1i(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).v1i = function (tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.m1i(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'double';
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.k1i(tag);
        var tmp;
        if (this.l1b().z18_1.j1b_1) {
          var tmp$ret$7 = toString(value);
          tmp = toString(minify(tmp$ret$7));
        } else {
          tmp = null;
        }
        var inputValue = tmp;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      var literal = value;
      try {
        var tmp0_elvis_lhs = get_double(literal);
        var tmp_0;
        if (tmp0_elvis_lhs == null) {
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'double', tag);
        } else {
          tmp_0 = tmp0_elvis_lhs;
        }
        tmp$ret$0 = tmp_0;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'double', tag);
        } else {
          throw $p;
        }
      }
    }
    var result = tmp$ret$0;
    var specialFp = this.l1b().z18_1.c1b_1;
    if (specialFp || isFinite_0(result))
      return result;
    // Inline function 'kotlinx.serialization.json.internal.InvalidFloatingPointDecoded' call
    var tmp2_0 = access$nonFiniteFpMessage$tJsonExceptionsKt(result, tag);
    // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
    var hint = "It is possible to deserialize them using 'JsonBuilder.allowSpecialFloatingPointValues = true'";
    var tmp_1;
    if (this.l1b().z18_1.j1b_1) {
      var tmp$ret$13 = toString(this.l1i());
      tmp_1 = toString(minify(tmp$ret$13));
    } else {
      tmp_1 = null;
    }
    var inputValue_0 = tmp_1;
    throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_0, null, hint, inputValue_0), tmp2_0, -1, null, inputValue_0, hint);
  };
  protoOf(AbstractJsonTreeDecoder).n15 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.v1i(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).w1i = function (tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.m1i(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'char';
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.k1i(tag);
        var tmp;
        if (this.l1b().z18_1.j1b_1) {
          var tmp$ret$7 = toString(value);
          tmp = toString(minify(tmp$ret$7));
        } else {
          tmp = null;
        }
        var inputValue = tmp;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      var literal = value;
      try {
        var tmp0_elvis_lhs = new Char(single(literal.p1b()));
        var tmp_0;
        if (tmp0_elvis_lhs == null) {
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'char', tag);
        } else {
          tmp_0 = tmp0_elvis_lhs;
        }
        tmp$ret$0 = tmp_0.w1_1;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'char', tag);
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(AbstractJsonTreeDecoder).o15 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.w1i(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).x1i = function (tag) {
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
    // Inline function 'kotlinx.serialization.json.internal.cast' call
    var value = this.m1i(tag);
    if (!(value instanceof JsonPrimitive)) {
      var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'string';
      // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
      var path = this.k1i(tag);
      var tmp;
      if (this.l1b().z18_1.j1b_1) {
        var tmp$ret$6 = toString(value);
        tmp = toString(minify(tmp$ret$6));
      } else {
        tmp = null;
      }
      var inputValue = tmp;
      throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
    }
    var value_0 = value;
    if (!(value_0 instanceof JsonLiteral)) {
      var tmp2_0 = "Expected string value for a non-null key '" + tag + "', got null literal instead";
      var tmp4 = this.k1i(tag);
      // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
      var hint = "Use 'coerceInputValues = true' in 'Json {}' builder to coerce nulls if property has a default value.";
      var tmp_0;
      if (this.l1b().z18_1.j1b_1) {
        var tmp$ret$10 = toString(this.l1i());
        tmp_0 = toString(minify(tmp$ret$10));
      } else {
        tmp_0 = null;
      }
      var inputValue_0 = tmp_0;
      throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_0, tmp4, hint, inputValue_0), tmp2_0, -1, tmp4, inputValue_0, hint);
    }
    if (!value_0.x1b_1 && !this.l1b().z18_1.u1a_1) {
      var tmp2_1 = "String literal for value of key '" + tag + "' should be quoted";
      var tmp4_0 = this.k1i(tag);
      // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
      var hint_0 = "Use 'isLenient = true' in 'Json {}' builder to accept non-compliant JSON.";
      var tmp_1;
      if (this.l1b().z18_1.j1b_1) {
        var tmp$ret$14 = toString(this.l1i());
        tmp_1 = toString(minify(tmp$ret$14));
      } else {
        tmp_1 = null;
      }
      var inputValue_1 = tmp_1;
      throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_1, tmp4_0, hint_0, inputValue_1), tmp2_1, -1, tmp4_0, inputValue_1, hint_0);
    }
    return value_0.z1b_1;
  };
  protoOf(AbstractJsonTreeDecoder).p15 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.x1i(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).y1i = function (tag, inlineDescriptor) {
    var tmp;
    if (get_isUnsignedNumber(inlineDescriptor)) {
      var tmp_0 = this.l1b();
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      var tmp2 = this.m1i(tag);
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var serialName = inlineDescriptor.lp();
      if (!(tmp2 instanceof JsonPrimitive)) {
        var tmp2_0 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(tmp2).o() + ' as the serialized body of ' + serialName;
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.k1i(tag);
        var tmp_1;
        if (this.l1b().z18_1.j1b_1) {
          var tmp$ret$7 = toString(tmp2);
          tmp_1 = toString(minify(tmp$ret$7));
        } else {
          tmp_1 = null;
        }
        var inputValue = tmp_1;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_0, path, null, inputValue), tmp2_0, -1, path, inputValue, null);
      }
      var lexer = StringJsonLexer_0(tmp_0, tmp2.p1b());
      tmp = new JsonDecoderForUnsignedTypes(lexer, this.l1b());
    } else {
      tmp = protoOf(NamedValueDecoder).r15.call(this, tag, inlineDescriptor);
    }
    return tmp;
  };
  protoOf(AbstractJsonTreeDecoder).r15 = function (tag, inlineDescriptor) {
    var tmp = ensureNotNull(tag);
    return this.y1i(typeof tmp === 'string' ? tmp : THROW_CCE(), inlineDescriptor);
  };
  protoOf(AbstractJsonTreeDecoder).cr = function (descriptor) {
    return !(this.c15() == null) ? protoOf(NamedValueDecoder).cr.call(this, descriptor) : (new JsonPrimitiveDecoder(this.l1b(), this.n1(), this.i1i_1)).cr(descriptor);
  };
  var JsonTreeDecoder$static_init_state;
  function JsonTreeDecoder$static_init() {
    var state = JsonTreeDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(JsonTreeDecoder);
    }
    JsonTreeDecoder$static_init_state = 0;
    try {
      AbstractJsonTreeDecoder$static_init();
    } catch ($p) {
      var reason = $p;
      JsonTreeDecoder$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function JsonTreeDecoder$coerceInputValue($this, descriptor, index, element) {
    var tmp0 = $this.l1b();
    var tmp$ret$0;
    $l$block_2: {
      // Inline function 'kotlinx.serialization.json.internal.tryCoerceValue' call
      var isOptional = descriptor.up(index);
      var elementDescriptor = descriptor.tp(index);
      var tmp;
      if (isOptional && !elementDescriptor.ep()) {
        tmp = element instanceof JsonNull;
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_2;
      }
      if (equals(elementDescriptor.mp(), SerialKind$ENUM$getInstance())) {
        var tmp_0;
        if (elementDescriptor.ep()) {
          tmp_0 = element instanceof JsonNull;
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$0 = false;
          break $l$block_2;
        }
        var tmp0_safe_receiver = element instanceof JsonPrimitive ? element : null;
        var tmp0_elvis_lhs = tmp0_safe_receiver == null ? null : get_contentOrNull(tmp0_safe_receiver);
        var tmp_1;
        if (tmp0_elvis_lhs == null) {
          tmp$ret$0 = false;
          break $l$block_2;
        } else {
          tmp_1 = tmp0_elvis_lhs;
        }
        var enumValue = tmp_1;
        var enumIndex = getJsonNameIndex(elementDescriptor, tmp0, enumValue);
        var coerceToNull = !tmp0.z18_1.x1a_1 && elementDescriptor.ep();
        if (enumIndex === -3 && (isOptional || coerceToNull)) {
          tmp$ret$0 = true;
          break $l$block_2;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  }
  function JsonTreeDecoder$throwUnknownKey($this, key) {
    var tmp2 = "Encountered an unknown key '" + key + "'";
    var tmp4 = $this.e15();
    // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
    var hint = "Use 'ignoreUnknownKeys = true' in 'Json {}' builder or '@JsonIgnoreUnknownKeys' annotation to ignore unknown keys.";
    var tmp;
    if ($this.l1b().z18_1.j1b_1) {
      var tmp$ret$3 = $this.n1().toString();
      tmp = toString(minify(tmp$ret$3));
    } else {
      tmp = null;
    }
    var inputValue = tmp;
    throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, tmp4, hint, inputValue), tmp2, -1, tmp4, inputValue, hint);
  }
  function JsonTreeDecoder(json, value, descriptor, polymorphicDiscriminator, polyDescriptor) {
    polymorphicDiscriminator = polymorphicDiscriminator === VOID ? null : polymorphicDiscriminator;
    polyDescriptor = polyDescriptor === VOID ? null : polyDescriptor;
    JsonTreeDecoder$static_init();
    AbstractJsonTreeDecoder.call(this, json, value, polymorphicDiscriminator);
    this.f1j_1 = value;
    this.g1j_1 = polyDescriptor;
    this.h1j_1 = this.n1().l1().t();
    this.i1j_1 = this.j1i_1.x1a_1 ? null : new JsonElementMarker(descriptor);
    this.j1j_1 = null;
    this.k1j_1 = null;
  }
  protoOf(JsonTreeDecoder).n1 = function () {
    return this.f1j_1;
  };
  protoOf(JsonTreeDecoder).wr = function (descriptor) {
    var entries = this.h1j_1;
    $l$loop: while (entries.u()) {
      var entry = entries.v();
      var key = entry.m1();
      var index = getJsonNameIndex(descriptor, this.l1b(), key);
      if (!(index === -3)) {
        if (this.j1i_1.z1a_1 && JsonTreeDecoder$coerceInputValue(this, descriptor, index, entry.n1())) {
          continue $l$loop;
        }
        var tmp0_safe_receiver = this.i1j_1;
        if (tmp0_safe_receiver == null)
          null;
        else {
          tmp0_safe_receiver.p1e(index);
        }
        this.j1j_1 = key;
        this.k1j_1 = entry.n1();
        return index;
      }
      if (!(key === this.i1i_1) && !ignoreUnknownKeys(descriptor, this.l1b())) {
        JsonTreeDecoder$throwUnknownKey(this, key);
      }
    }
    var tmp1_safe_receiver = this.i1j_1;
    var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.q1e();
    var markerIndex = tmp2_elvis_lhs == null ? -1 : tmp2_elvis_lhs;
    if (!(markerIndex === -1)) {
      this.j1j_1 = descriptor.qp(markerIndex);
      this.k1j_1 = null;
    }
    return markerIndex;
  };
  protoOf(JsonTreeDecoder).qq = function () {
    var tmp;
    var tmp0_safe_receiver = this.i1j_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.o1e_1;
    if (!(tmp1_elvis_lhs == null ? false : tmp1_elvis_lhs)) {
      tmp = protoOf(AbstractJsonTreeDecoder).qq.call(this);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(JsonTreeDecoder).y14 = function (descriptor, index) {
    var tmp0_elvis_lhs = this.j1j_1;
    return tmp0_elvis_lhs == null ? descriptor.qp(index) : tmp0_elvis_lhs;
  };
  protoOf(JsonTreeDecoder).m1i = function (tag) {
    var tmp0_elvis_lhs = this.k1j_1;
    return tmp0_elvis_lhs == null ? getValue(this.n1(), tag) : tmp0_elvis_lhs;
  };
  protoOf(JsonTreeDecoder).fr = function (descriptor) {
    if (descriptor === this.g1j_1) {
      var tmp = this.l1b();
      var tmp2 = this.l1i();
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var serialName = this.g1j_1.lp();
      if (!(tmp2 instanceof JsonObject)) {
        var tmp2_0 = 'Expected ' + getKClass(JsonObject).o() + ', but had ' + getKClassFromExpression(tmp2).o() + ' as the serialized body of ' + serialName;
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.e15();
        var tmp_0;
        if (this.l1b().z18_1.j1b_1) {
          var tmp$ret$6 = toString(tmp2);
          tmp_0 = toString(minify(tmp$ret$6));
        } else {
          tmp_0 = null;
        }
        var inputValue = tmp_0;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_0, path, null, inputValue), tmp2_0, -1, path, inputValue, null);
      }
      return new JsonTreeDecoder(tmp, tmp2, descriptor, this.i1i_1, this.g1j_1);
    }
    return protoOf(AbstractJsonTreeDecoder).fr.call(this, descriptor);
  };
  var JsonTreeListDecoder$static_init_state;
  function JsonTreeListDecoder$static_init() {
    var state = JsonTreeListDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(JsonTreeListDecoder);
    }
    JsonTreeListDecoder$static_init_state = 0;
    try {
      AbstractJsonTreeDecoder$static_init();
    } catch ($p) {
      var reason = $p;
      JsonTreeListDecoder$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function JsonTreeListDecoder(json, value) {
    JsonTreeListDecoder$static_init();
    AbstractJsonTreeDecoder.call(this, json, value);
    this.r1j_1 = value;
    this.s1j_1 = this.r1j_1.e1();
    this.t1j_1 = -1;
  }
  protoOf(JsonTreeListDecoder).n1 = function () {
    return this.r1j_1;
  };
  protoOf(JsonTreeListDecoder).y14 = function (descriptor, index) {
    return index.toString();
  };
  protoOf(JsonTreeListDecoder).m1i = function (tag) {
    return this.r1j_1.d1(toInt(tag));
  };
  protoOf(JsonTreeListDecoder).wr = function (descriptor) {
    while (this.t1j_1 < (this.s1j_1 - 1 | 0)) {
      this.t1j_1 = this.t1j_1 + 1 | 0;
      return this.t1j_1;
    }
    return -1;
  };
  var JsonPrimitiveDecoder$static_init_state;
  function JsonPrimitiveDecoder$static_init() {
    var state = JsonPrimitiveDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(JsonPrimitiveDecoder);
    }
    JsonPrimitiveDecoder$static_init_state = 0;
    try {
      AbstractJsonTreeDecoder$static_init();
    } catch ($p) {
      var reason = $p;
      JsonPrimitiveDecoder$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function JsonPrimitiveDecoder(json, value, polymorphicDiscriminator) {
    polymorphicDiscriminator = polymorphicDiscriminator === VOID ? null : polymorphicDiscriminator;
    JsonPrimitiveDecoder$static_init();
    AbstractJsonTreeDecoder.call(this, json, value, polymorphicDiscriminator);
    this.a1k_1 = value;
    this.s15('primitive');
  }
  protoOf(JsonPrimitiveDecoder).n1 = function () {
    return this.a1k_1;
  };
  protoOf(JsonPrimitiveDecoder).wr = function (descriptor) {
    return 0;
  };
  protoOf(JsonPrimitiveDecoder).m1i = function (tag) {
    // Inline function 'kotlin.require' call
    if (!(tag === 'primitive')) {
      var message = "This input can only handle primitives with 'primitive' tag";
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    return this.a1k_1;
  };
  var JsonTreeMapDecoder$static_init_state;
  function JsonTreeMapDecoder$static_init() {
    var state = JsonTreeMapDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(JsonTreeMapDecoder);
    }
    JsonTreeMapDecoder$static_init_state = 0;
    try {
      JsonTreeDecoder$static_init();
    } catch ($p) {
      var reason = $p;
      JsonTreeMapDecoder$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function JsonTreeMapDecoder(json, value, descriptor) {
    JsonTreeMapDecoder$static_init();
    JsonTreeDecoder.call(this, json, value, descriptor);
    this.n1k_1 = toList(value.o2());
    this.o1k_1 = imul(this.n1k_1.e1(), 2);
    this.p1k_1 = -1;
  }
  protoOf(JsonTreeMapDecoder).y14 = function (descriptor, index) {
    var i = index / 2 | 0;
    return this.n1k_1.d1(i);
  };
  protoOf(JsonTreeMapDecoder).wr = function (descriptor) {
    while (this.p1k_1 < (this.o1k_1 - 1 | 0)) {
      this.p1k_1 = this.p1k_1 + 1 | 0;
      return this.p1k_1;
    }
    return -1;
  };
  protoOf(JsonTreeMapDecoder).m1i = function (tag) {
    return (this.p1k_1 % 2 | 0) === 0 ? JsonPrimitive_1(tag) : getValue(this.n1(), tag);
  };
  protoOf(JsonTreeMapDecoder).gr = function (descriptor) {
  };
  function writeJson(json, value, serializer) {
    var result = {_v: null};
    var encoder = new JsonTreeEncoder(json, writeJson$lambda(result));
    encoder.xs(serializer, value);
    var tmp;
    if (result._v == null) {
      throwUninitializedPropertyAccessException('result');
    } else {
      tmp = result._v;
    }
    return tmp;
  }
  function JsonTreeEncoder(json, nodeConsumer) {
    AbstractJsonTreeEncoder.call(this, json, nodeConsumer);
    // Inline function 'kotlin.collections.linkedMapOf' call
    this.c1l_1 = LinkedHashMap$LinkedHashMap_init_$Create$();
  }
  protoOf(JsonTreeEncoder).d1l = function (key, element) {
    // Inline function 'kotlin.collections.set' call
    this.c1l_1.v2(key, element);
  };
  protoOf(JsonTreeEncoder).ys = function (descriptor, index, serializer, value) {
    if (!(value == null) || this.t1k_1.x1a_1) {
      protoOf(AbstractJsonTreeEncoder).ys.call(this, descriptor, index, serializer, value);
    }
  };
  protoOf(JsonTreeEncoder).e1l = function () {
    return new JsonObject(this.c1l_1);
  };
  function AbstractJsonTreeEncoder$inlineUnsignedNumberEncoder($this, tag) {
    return new AbstractJsonTreeEncoder$inlineUnsignedNumberEncoder$1($this, tag);
  }
  function AbstractJsonTreeEncoder$inlineUnquotedLiteralEncoder($this, tag, inlineDescriptor) {
    return new AbstractJsonTreeEncoder$inlineUnquotedLiteralEncoder$1($this, tag, inlineDescriptor);
  }
  function AbstractJsonTreeEncoder$inlineUnsignedNumberEncoder$1(this$0, $tag) {
    this.t1l_1 = this$0;
    this.u1l_1 = $tag;
    AbstractEncoder.call(this);
    this.s1l_1 = this$0.r1k_1.ur();
  }
  protoOf(AbstractJsonTreeEncoder$inlineUnsignedNumberEncoder$1).ur = function () {
    return this.s1l_1;
  };
  protoOf(AbstractJsonTreeEncoder$inlineUnsignedNumberEncoder$1).v1l = function (s) {
    return this.t1l_1.d1l(this.u1l_1, new JsonLiteral(s, false));
  };
  protoOf(AbstractJsonTreeEncoder$inlineUnsignedNumberEncoder$1).es = function (value) {
    // Inline function 'kotlin.toUInt' call
    var tmp$ret$0 = UInt$__init__impl__unqkj9(value);
    return this.v1l(UInt$toString_impl_7thbfb(tmp$ret$0));
  };
  protoOf(AbstractJsonTreeEncoder$inlineUnsignedNumberEncoder$1).fs = function (value) {
    // Inline function 'kotlin.toULong' call
    var tmp$ret$0 = ULong$__init__impl__fjierw(value);
    return this.v1l(ULong$toString_impl_7aquc2(tmp$ret$0));
  };
  protoOf(AbstractJsonTreeEncoder$inlineUnsignedNumberEncoder$1).cs = function (value) {
    // Inline function 'kotlin.toUByte' call
    var tmp$ret$0 = UByte$__init__impl__jlrdug(value);
    return this.v1l(UByte$toString_impl_38hv9i(tmp$ret$0));
  };
  protoOf(AbstractJsonTreeEncoder$inlineUnsignedNumberEncoder$1).ds = function (value) {
    // Inline function 'kotlin.toUShort' call
    var tmp$ret$0 = UShort$__init__impl__7pn4oy(value);
    return this.v1l(UShort$toString_impl_f4m4f0(tmp$ret$0));
  };
  function AbstractJsonTreeEncoder$inlineUnquotedLiteralEncoder$1(this$0, $tag, $inlineDescriptor) {
    this.w1l_1 = this$0;
    this.x1l_1 = $tag;
    this.y1l_1 = $inlineDescriptor;
    AbstractEncoder.call(this);
  }
  protoOf(AbstractJsonTreeEncoder$inlineUnquotedLiteralEncoder$1).ur = function () {
    return this.w1l_1.r1k_1.ur();
  };
  protoOf(AbstractJsonTreeEncoder$inlineUnquotedLiteralEncoder$1).js = function (value) {
    return this.w1l_1.d1l(this.x1l_1, new JsonLiteral(value, false, this.y1l_1));
  };
  function AbstractJsonTreeEncoder$AbstractJsonTreeEncoder$beginStructure$lambda(this$0) {
    return function (node) {
      this$0.d1l(this$0.l16(), node);
      return Unit$instance;
    };
  }
  function AbstractJsonTreeEncoder(json, nodeConsumer) {
    NamedValueEncoder.call(this);
    this.r1k_1 = json;
    this.s1k_1 = nodeConsumer;
    this.t1k_1 = this.r1k_1.z18_1;
    this.u1k_1 = null;
    this.v1k_1 = null;
  }
  protoOf(AbstractJsonTreeEncoder).l1b = function () {
    return this.r1k_1;
  };
  protoOf(AbstractJsonTreeEncoder).ur = function () {
    return this.r1k_1.ur();
  };
  protoOf(AbstractJsonTreeEncoder).y14 = function (descriptor, index) {
    return getJsonElementName(descriptor, this.r1k_1, index);
  };
  protoOf(AbstractJsonTreeEncoder).u1c = function (element) {
    var tmp;
    if (!(this.u1k_1 == null)) {
      tmp = !(element instanceof JsonObject);
    } else {
      tmp = false;
    }
    if (tmp) {
      throwJsonElementPolymorphicException(this.v1k_1, element);
    }
    this.xs(JsonElementSerializer$getInstance(), element);
  };
  protoOf(AbstractJsonTreeEncoder).ct = function (descriptor, index) {
    return this.t1k_1.s1a_1;
  };
  protoOf(AbstractJsonTreeEncoder).d15 = function (parentName, childName) {
    return childName;
  };
  protoOf(AbstractJsonTreeEncoder).at = function () {
  };
  protoOf(AbstractJsonTreeEncoder).as = function () {
    var tmp0_elvis_lhs = this.c15();
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return this.s1k_1(JsonNull$getInstance());
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var tag = tmp;
    this.f1l(tag);
  };
  protoOf(AbstractJsonTreeEncoder).f1l = function (tag) {
    return this.d1l(tag, JsonNull$getInstance());
  };
  protoOf(AbstractJsonTreeEncoder).y15 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.f1l(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeEncoder).g1l = function (tag, value) {
    return this.d1l(tag, JsonPrimitive_0(value));
  };
  protoOf(AbstractJsonTreeEncoder).z15 = function (tag, value) {
    var tmp = ensureNotNull(tag);
    return this.g1l(typeof tmp === 'string' ? tmp : THROW_CCE(), value);
  };
  protoOf(AbstractJsonTreeEncoder).h1l = function (tag, value) {
    return this.d1l(tag, JsonPrimitive_0(value));
  };
  protoOf(AbstractJsonTreeEncoder).a16 = function (tag, value) {
    var tmp = ensureNotNull(tag);
    return this.h1l(typeof tmp === 'string' ? tmp : THROW_CCE(), value);
  };
  protoOf(AbstractJsonTreeEncoder).i1l = function (tag, value) {
    return this.d1l(tag, JsonPrimitive_0(value));
  };
  protoOf(AbstractJsonTreeEncoder).b16 = function (tag, value) {
    var tmp = ensureNotNull(tag);
    return this.i1l(typeof tmp === 'string' ? tmp : THROW_CCE(), value);
  };
  protoOf(AbstractJsonTreeEncoder).j1l = function (tag, value) {
    return this.d1l(tag, JsonPrimitive_0(value));
  };
  protoOf(AbstractJsonTreeEncoder).c16 = function (tag, value) {
    var tmp = ensureNotNull(tag);
    return this.j1l(typeof tmp === 'string' ? tmp : THROW_CCE(), value);
  };
  protoOf(AbstractJsonTreeEncoder).k1l = function (tag, value) {
    this.d1l(tag, JsonPrimitive_0(value));
    if (!this.t1k_1.c1b_1 && !isFinite(value)) {
      throw InvalidFloatingPointEncoded(value, tag);
    }
  };
  protoOf(AbstractJsonTreeEncoder).d16 = function (tag, value) {
    var tmp = ensureNotNull(tag);
    return this.k1l(typeof tmp === 'string' ? tmp : THROW_CCE(), value);
  };
  protoOf(AbstractJsonTreeEncoder).xs = function (serializer, value) {
    if (!(this.c15() == null) || !get_requiresTopLevelTag(carrierDescriptor(serializer.do(), this.ur()))) {
      $l$block: {
        // Inline function 'kotlinx.serialization.json.internal.encodePolymorphically' call
        if (this.l1b().z18_1.a1b_1) {
          serializer.eo(this, value);
          break $l$block;
        }
        var isPolymorphicSerializer = serializer instanceof AbstractPolymorphicSerializer;
        var tmp;
        if (isPolymorphicSerializer) {
          tmp = !this.l1b().z18_1.i1b_1.equals(ClassDiscriminatorMode$NONE$getInstance());
        } else {
          switch (this.l1b().z18_1.i1b_1.a1_1) {
            case 0:
            case 2:
              var tmp_0 = false;
              break;
            case 1:
              // Inline function 'kotlin.let' call

              var it = serializer.do().mp();
              tmp_0 = equals(it, StructureKind$CLASS$getInstance()) || equals(it, StructureKind$OBJECT$getInstance());
              break;
            default:
              noWhenBranchMatchedException();
              break;
          }
          tmp = tmp_0;
        }
        var needDiscriminator = tmp;
        var baseClassDiscriminator = needDiscriminator ? classDiscriminator(serializer.do(), this.l1b()) : null;
        var tmp_1;
        if (isPolymorphicSerializer) {
          var casted = serializer instanceof AbstractPolymorphicSerializer ? serializer : THROW_CCE();
          $l$block_0: {
            // Inline function 'kotlin.requireNotNull' call
            if (value == null) {
              var message = 'Value for serializer ' + toString(serializer.do()) + ' should always be non-null. Please report issue to the kotlinx.serialization tracker.';
              throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
            } else {
              break $l$block_0;
            }
          }
          var actual = findPolymorphicSerializer_0(casted, this, value);
          tmp_1 = isInterface(actual, SerializationStrategy) ? actual : THROW_CCE();
        } else {
          tmp_1 = serializer;
        }
        var actualSerializer = tmp_1;
        if (!(baseClassDiscriminator == null)) {
          access$checkEncodingConflicts$tPolymorphicKt(this.l1b(), serializer, actualSerializer, baseClassDiscriminator);
          checkKind(actualSerializer.do().mp());
          var serialName = actualSerializer.do().lp();
          this.u1k_1 = baseClassDiscriminator;
          this.v1k_1 = serialName;
        }
        actualSerializer.eo(this, value);
      }
    } else {
      // Inline function 'kotlin.run' call
      (new JsonPrimitiveEncoder(this.r1k_1, this.s1k_1)).xs(serializer, value);
    }
  };
  protoOf(AbstractJsonTreeEncoder).l1l = function (tag, value) {
    this.d1l(tag, JsonPrimitive_0(value));
    if (!this.t1k_1.c1b_1 && !isFinite_0(value)) {
      throw InvalidFloatingPointEncoded(value, tag);
    }
  };
  protoOf(AbstractJsonTreeEncoder).e16 = function (tag, value) {
    var tmp = ensureNotNull(tag);
    return this.l1l(typeof tmp === 'string' ? tmp : THROW_CCE(), value);
  };
  protoOf(AbstractJsonTreeEncoder).m1l = function (tag, value) {
    return this.d1l(tag, JsonPrimitive_2(value));
  };
  protoOf(AbstractJsonTreeEncoder).f16 = function (tag, value) {
    var tmp = ensureNotNull(tag);
    return this.m1l(typeof tmp === 'string' ? tmp : THROW_CCE(), value);
  };
  protoOf(AbstractJsonTreeEncoder).n1l = function (tag, value) {
    return this.d1l(tag, JsonPrimitive_1(toString_1(value)));
  };
  protoOf(AbstractJsonTreeEncoder).g16 = function (tag, value) {
    var tmp = ensureNotNull(tag);
    return this.n1l(typeof tmp === 'string' ? tmp : THROW_CCE(), value);
  };
  protoOf(AbstractJsonTreeEncoder).o1l = function (tag, value) {
    return this.d1l(tag, JsonPrimitive_1(value));
  };
  protoOf(AbstractJsonTreeEncoder).h16 = function (tag, value) {
    var tmp = ensureNotNull(tag);
    return this.o1l(typeof tmp === 'string' ? tmp : THROW_CCE(), value);
  };
  protoOf(AbstractJsonTreeEncoder).p1l = function (tag, enumDescriptor, ordinal) {
    return this.d1l(tag, JsonPrimitive_1(enumDescriptor.qp(ordinal)));
  };
  protoOf(AbstractJsonTreeEncoder).i16 = function (tag, enumDescriptor, ordinal) {
    var tmp = ensureNotNull(tag);
    return this.p1l(typeof tmp === 'string' ? tmp : THROW_CCE(), enumDescriptor, ordinal);
  };
  protoOf(AbstractJsonTreeEncoder).q1l = function (tag, value) {
    this.d1l(tag, JsonPrimitive_1(toString(value)));
  };
  protoOf(AbstractJsonTreeEncoder).w15 = function (tag, value) {
    var tmp = ensureNotNull(tag);
    return this.q1l(typeof tmp === 'string' ? tmp : THROW_CCE(), value);
  };
  protoOf(AbstractJsonTreeEncoder).r1l = function (tag, inlineDescriptor) {
    return get_isUnsignedNumber(inlineDescriptor) ? AbstractJsonTreeEncoder$inlineUnsignedNumberEncoder(this, tag) : get_isUnquotedLiteral(inlineDescriptor) ? AbstractJsonTreeEncoder$inlineUnquotedLiteralEncoder(this, tag, inlineDescriptor) : protoOf(NamedValueEncoder).j16.call(this, tag, inlineDescriptor);
  };
  protoOf(AbstractJsonTreeEncoder).j16 = function (tag, inlineDescriptor) {
    var tmp = ensureNotNull(tag);
    return this.r1l(typeof tmp === 'string' ? tmp : THROW_CCE(), inlineDescriptor);
  };
  protoOf(AbstractJsonTreeEncoder).ls = function (descriptor) {
    var tmp;
    if (!(this.c15() == null)) {
      if (!(this.u1k_1 == null))
        this.v1k_1 = descriptor.lp();
      tmp = protoOf(NamedValueEncoder).ls.call(this, descriptor);
    } else {
      tmp = (new JsonPrimitiveEncoder(this.r1k_1, this.s1k_1)).ls(descriptor);
    }
    return tmp;
  };
  protoOf(AbstractJsonTreeEncoder).fr = function (descriptor) {
    var tmp;
    if (this.c15() == null) {
      tmp = this.s1k_1;
    } else {
      tmp = AbstractJsonTreeEncoder$AbstractJsonTreeEncoder$beginStructure$lambda(this);
    }
    var consumer = tmp;
    var tmp0_subject = descriptor.mp();
    var tmp_0;
    var tmp_1;
    if (equals(tmp0_subject, StructureKind$LIST$getInstance())) {
      tmp_1 = true;
    } else {
      tmp_1 = tmp0_subject instanceof PolymorphicKind;
    }
    if (tmp_1) {
      tmp_0 = new JsonTreeListEncoder(this.r1k_1, consumer);
    } else {
      if (equals(tmp0_subject, StructureKind$MAP$getInstance())) {
        // Inline function 'kotlinx.serialization.json.internal.selectMapMode' call
        var this_0 = this.r1k_1;
        var keyDescriptor = carrierDescriptor(descriptor.tp(0), this_0.ur());
        var keyKind = keyDescriptor.mp();
        var tmp_2;
        var tmp_3;
        if (keyKind instanceof PrimitiveKind) {
          tmp_3 = true;
        } else {
          tmp_3 = equals(keyKind, SerialKind$ENUM$getInstance());
        }
        if (tmp_3) {
          tmp_2 = new JsonTreeMapEncoder(this.r1k_1, consumer);
        } else {
          if (this_0.z18_1.v1a_1) {
            tmp_2 = new JsonTreeListEncoder(this.r1k_1, consumer);
          } else {
            throw InvalidKeyKindException(keyDescriptor);
          }
        }
        tmp_0 = tmp_2;
      } else {
        tmp_0 = new JsonTreeEncoder(this.r1k_1, consumer);
      }
    }
    var encoder = tmp_0;
    var discriminator = this.u1k_1;
    if (!(discriminator == null)) {
      if (encoder instanceof JsonTreeMapEncoder) {
        encoder.d1l('key', JsonPrimitive_1(discriminator));
        var tmp1_elvis_lhs = this.v1k_1;
        encoder.d1l('value', JsonPrimitive_1(tmp1_elvis_lhs == null ? descriptor.lp() : tmp1_elvis_lhs));
      } else {
        var tmp2_elvis_lhs = this.v1k_1;
        encoder.d1l(discriminator, JsonPrimitive_1(tmp2_elvis_lhs == null ? descriptor.lp() : tmp2_elvis_lhs));
      }
      this.u1k_1 = null;
      this.v1k_1 = null;
    }
    return encoder;
  };
  protoOf(AbstractJsonTreeEncoder).k16 = function (descriptor) {
    this.s1k_1(this.e1l());
  };
  function get_requiresTopLevelTag(_this__u8e3s4) {
    var tmp;
    if (_this__u8e3s4.mp() instanceof PrimitiveKind) {
      tmp = true;
    } else {
      tmp = _this__u8e3s4.mp() === SerialKind$ENUM$getInstance();
    }
    return tmp;
  }
  function JsonPrimitiveEncoder(json, nodeConsumer) {
    AbstractJsonTreeEncoder.call(this, json, nodeConsumer);
    this.o1m_1 = null;
    this.s15('primitive');
  }
  protoOf(JsonPrimitiveEncoder).d1l = function (key, element) {
    // Inline function 'kotlin.require' call
    if (!(key === 'primitive')) {
      var message = "This output can only consume primitives with 'primitive' tag";
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.require' call
    if (!(this.o1m_1 == null)) {
      var message_0 = 'Primitive element was already recorded. Does call to .encodeXxx happen more than once?';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_0));
    }
    this.o1m_1 = element;
    this.s1k_1(element);
  };
  protoOf(JsonPrimitiveEncoder).e1l = function () {
    var tmp0 = this.o1m_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.requireNotNull' call
      if (tmp0 == null) {
        var message = 'Primitive element has not been recorded. Is call to .encodeXxx is missing in serializer?';
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
      } else {
        tmp$ret$0 = tmp0;
        break $l$block;
      }
    }
    return tmp$ret$0;
  };
  function JsonTreeListEncoder(json, nodeConsumer) {
    AbstractJsonTreeEncoder.call(this, json, nodeConsumer);
    // Inline function 'kotlin.collections.arrayListOf' call
    this.v1m_1 = ArrayList$ArrayList_init_$Create$();
  }
  protoOf(JsonTreeListEncoder).y14 = function (descriptor, index) {
    return index.toString();
  };
  protoOf(JsonTreeListEncoder).d1l = function (key, element) {
    var idx = toInt(key);
    this.v1m_1.t2(idx, element);
  };
  protoOf(JsonTreeListEncoder).e1l = function () {
    return new JsonArray(this.v1m_1);
  };
  function JsonTreeMapEncoder$_get_tag__if4llz($this) {
    var tmp = $this.g1m_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('tag');
    }
  }
  function JsonTreeMapEncoder(json, nodeConsumer) {
    JsonTreeEncoder.call(this, json, nodeConsumer);
    this.h1m_1 = true;
  }
  protoOf(JsonTreeMapEncoder).d1l = function (key, element) {
    if (this.h1m_1) {
      var tmp;
      if (element instanceof JsonPrimitive) {
        tmp = element.p1b();
      } else {
        if (element instanceof JsonObject) {
          throw InvalidKeyKindException(JsonObjectSerializer$getInstance().g1c_1);
        } else {
          if (element instanceof JsonArray) {
            throw InvalidKeyKindException(JsonArraySerializer$getInstance().h1c_1);
          } else {
            noWhenBranchMatchedException();
          }
        }
      }
      this.g1m_1 = tmp;
      this.h1m_1 = false;
    } else {
      var tmp0 = this.c1l_1;
      // Inline function 'kotlin.collections.set' call
      var key_0 = JsonTreeMapEncoder$_get_tag__if4llz(this);
      tmp0.v2(key_0, element);
      this.h1m_1 = true;
    }
  };
  protoOf(JsonTreeMapEncoder).e1l = function () {
    return new JsonObject(this.c1l_1);
  };
  function writeJson$lambda($result) {
    return function (it) {
      $result._v = it;
      return Unit$instance;
    };
  }
  function AbstractJsonLexer$appendEscape($this, lastPosition, current) {
    $this.w1m(lastPosition, current);
    return AbstractJsonLexer$appendEsc($this, current + 1 | 0);
  }
  function AbstractJsonLexer$decodedString($this, lastPosition, currentPosition) {
    $this.w1m(lastPosition, currentPosition);
    var result = $this.v19_1.toString();
    $this.v19_1.kc(0);
    return result;
  }
  function AbstractJsonLexer$takePeeked($this) {
    // Inline function 'kotlin.also' call
    var this_0 = ensureNotNull($this.u19_1);
    $this.u19_1 = null;
    return this_0;
  }
  function AbstractJsonLexer$wasUnquotedString($this) {
    return !(charSequenceGet($this.x1m(), $this.s19_1 - 1 | 0) === Char$__init__impl__fq95zl(34));
  }
  function AbstractJsonLexer$appendEsc($this, startPosition) {
    var currentPosition = startPosition;
    currentPosition = $this.y1m(currentPosition);
    if (currentPosition === -1) {
      $this.s1e('Expected escape sequence to continue, got EOF');
    }
    var tmp = $this.x1m();
    var _unary__edvuaz = currentPosition;
    currentPosition = _unary__edvuaz + 1 | 0;
    var currentChar = charSequenceGet(tmp, _unary__edvuaz);
    if (currentChar === Char$__init__impl__fq95zl(117)) {
      return AbstractJsonLexer$appendHex($this, $this.x1m(), currentPosition);
    }
    // Inline function 'kotlin.code' call
    var tmp$ret$0 = Char$toInt_impl_972ymf(currentChar);
    var c = escapeToChar(tmp$ret$0);
    if (c === Char$__init__impl__fq95zl(0)) {
      $this.s1e("Invalid escaped char '" + toString_1(currentChar) + "'");
    }
    $this.v19_1.s(c);
    return currentPosition;
  }
  function AbstractJsonLexer$appendHex($this, source, startPos) {
    if ((startPos + 4 | 0) >= charSequenceLength(source)) {
      $this.s19_1 = startPos;
      $this.z1m();
      if (($this.s19_1 + 4 | 0) >= charSequenceLength(source)) {
        $this.s1e('Unexpected EOF during unicode escape');
      }
      return AbstractJsonLexer$appendHex($this, source, $this.s19_1);
    }
    $this.v19_1.s(numberToChar((((AbstractJsonLexer$fromHexChar($this, source, startPos) << 12) + (AbstractJsonLexer$fromHexChar($this, source, startPos + 1 | 0) << 8) | 0) + (AbstractJsonLexer$fromHexChar($this, source, startPos + 2 | 0) << 4) | 0) + AbstractJsonLexer$fromHexChar($this, source, startPos + 3 | 0) | 0));
    return startPos + 4 | 0;
  }
  function AbstractJsonLexer$fromHexChar($this, source, currentPosition) {
    var character = charSequenceGet(source, currentPosition);
    var tmp;
    if (Char$__init__impl__fq95zl(48) <= character ? character <= Char$__init__impl__fq95zl(57) : false) {
      // Inline function 'kotlin.code' call
      var tmp_0 = Char$toInt_impl_972ymf(character);
      // Inline function 'kotlin.code' call
      var this_0 = Char$__init__impl__fq95zl(48);
      tmp = tmp_0 - Char$toInt_impl_972ymf(this_0) | 0;
    } else if (Char$__init__impl__fq95zl(97) <= character ? character <= Char$__init__impl__fq95zl(102) : false) {
      // Inline function 'kotlin.code' call
      var tmp_1 = Char$toInt_impl_972ymf(character);
      // Inline function 'kotlin.code' call
      var this_1 = Char$__init__impl__fq95zl(97);
      tmp = (tmp_1 - Char$toInt_impl_972ymf(this_1) | 0) + 10 | 0;
    } else if (Char$__init__impl__fq95zl(65) <= character ? character <= Char$__init__impl__fq95zl(70) : false) {
      // Inline function 'kotlin.code' call
      var tmp_2 = Char$toInt_impl_972ymf(character);
      // Inline function 'kotlin.code' call
      var this_2 = Char$__init__impl__fq95zl(65);
      tmp = (tmp_2 - Char$toInt_impl_972ymf(this_2) | 0) + 10 | 0;
    } else {
      $this.s1e("Invalid toHexChar char '" + toString_1(character) + "' in unicode escape");
    }
    return tmp;
  }
  function consumeBoolean2($this, start) {
    var current = $this.y1m(start);
    if (current >= charSequenceLength($this.x1m()) || current === -1) {
      $this.s1e('EOF');
    }
    var tmp = $this.x1m();
    var _unary__edvuaz = current;
    current = _unary__edvuaz + 1 | 0;
    // Inline function 'kotlin.code' call
    var this_0 = charSequenceGet(tmp, _unary__edvuaz);
    var tmp0_subject = Char$toInt_impl_972ymf(this_0) | 32;
    var tmp_0;
    // Inline function 'kotlin.code' call
    var this_1 = Char$__init__impl__fq95zl(116);
    if (tmp0_subject === Char$toInt_impl_972ymf(this_1)) {
      AbstractJsonLexer$consumeBooleanLiteral($this, 'rue', current);
      tmp_0 = true;
    } else {
      // Inline function 'kotlin.code' call
      var this_2 = Char$__init__impl__fq95zl(102);
      if (tmp0_subject === Char$toInt_impl_972ymf(this_2)) {
        AbstractJsonLexer$consumeBooleanLiteral($this, 'alse', current);
        tmp_0 = false;
      } else {
        $this.s1e("Expected valid boolean literal prefix, but had '" + $this.b1g() + "'");
      }
    }
    return tmp_0;
  }
  function AbstractJsonLexer$consumeBooleanLiteral($this, literalSuffix, current) {
    if ((charSequenceLength($this.x1m()) - current | 0) < literalSuffix.length) {
      $this.s1e('Unexpected end of boolean literal');
    }
    var inductionVariable = 0;
    var last = charSequenceLength(literalSuffix) - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var expected = charCodeAt(literalSuffix, i);
        var actual = charSequenceGet($this.x1m(), current + i | 0);
        // Inline function 'kotlin.code' call
        // Inline function 'kotlin.code' call
        if (!(Char$toInt_impl_972ymf(expected) === (Char$toInt_impl_972ymf(actual) | 32))) {
          $this.s1e("Expected valid boolean literal prefix, but had '" + $this.b1g() + "'");
        }
      }
       while (inductionVariable <= last);
    $this.s19_1 = current + literalSuffix.length | 0;
  }
  function AbstractJsonLexer$consumeNumericLiteral$calculateExponent(exponentAccumulator, isExponentPositive) {
    switch (isExponentPositive) {
      case false:
        // Inline function 'kotlin.math.pow' call

        var x = -toNumber(exponentAccumulator);
        var tmp = Math.pow(10.0, x);
        break;
      case true:
        // Inline function 'kotlin.math.pow' call

        var x_0 = toNumber(exponentAccumulator);
        tmp = Math.pow(10.0, x_0);
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    return tmp;
  }
  function AbstractJsonLexer(configuration) {
    this.r19_1 = configuration;
    this.s19_1 = 0;
    this.t19_1 = new JsonPath(this.r19_1);
    this.u19_1 = null;
    this.v19_1 = StringBuilder$StringBuilder_init_$Create$_0();
  }
  protoOf(AbstractJsonLexer).z1m = function () {
  };
  protoOf(AbstractJsonLexer).r1h = function () {
    var current = this.a1n();
    var source = this.x1m();
    if (current >= charSequenceLength(source) || current === -1)
      return false;
    if (charSequenceGet(source, current) === Char$__init__impl__fq95zl(44)) {
      this.s19_1 = this.s19_1 + 1 | 0;
      return true;
    }
    return false;
  };
  protoOf(AbstractJsonLexer).b1n = function (c) {
    return c === Char$__init__impl__fq95zl(125) || c === Char$__init__impl__fq95zl(93) || (c === Char$__init__impl__fq95zl(58) || c === Char$__init__impl__fq95zl(44)) ? false : true;
  };
  protoOf(AbstractJsonLexer).w19 = function () {
    var nextToken = this.d1g();
    if (!(nextToken === 10)) {
      this.s1e('Expected EOF after parsing, but had ' + toString_1(charSequenceGet(this.x1m(), this.s19_1 - 1 | 0)) + ' instead');
    }
  };
  protoOf(AbstractJsonLexer).x1f = function (expected) {
    var token = this.d1g();
    if (!(token === expected)) {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.fail' call
      var expected_0 = tokenDescription(expected);
      var position = true && this.s19_1 > 0 ? this.s19_1 - 1 | 0 : this.s19_1;
      var s = this.s19_1 === charSequenceLength(this.x1m()) || position < 0 ? 'EOF' : toString_1(charSequenceGet(this.x1m(), position));
      var tmp$ret$1 = 'Expected ' + expected_0 + ", but had '" + s + "' instead";
      this.s1e(tmp$ret$1, position);
    }
    return token;
  };
  protoOf(AbstractJsonLexer).c1n = function (expected) {
    if (this.s19_1 > 0 && expected === Char$__init__impl__fq95zl(34)) {
      var tmp$ret$0;
      $l$block: {
        // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.withPositionRollback' call
        var snapshot = this.s19_1;
        try {
          this.s19_1 = this.s19_1 - 1 | 0;
          tmp$ret$0 = this.b1g();
          break $l$block;
        }finally {
          this.s19_1 = snapshot;
        }
      }
      var inputLiteral = tmp$ret$0;
      if (inputLiteral === 'null') {
        this.r1e("Expected string literal but 'null' literal was found", this.s19_1 - 1 | 0, "Use 'coerceInputValues = true' in 'Json {}' builder to coerce nulls if property has a default value.");
      }
    }
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.fail' call
    var expectedToken = charToTokenClass(expected);
    var expected_0 = tokenDescription(expectedToken);
    var position = true && this.s19_1 > 0 ? this.s19_1 - 1 | 0 : this.s19_1;
    var s = this.s19_1 === charSequenceLength(this.x1m()) || position < 0 ? 'EOF' : toString_1(charSequenceGet(this.x1m(), position));
    var tmp$ret$3 = 'Expected ' + expected_0 + ", but had '" + s + "' instead";
    this.s1e(tmp$ret$3, position);
  };
  protoOf(AbstractJsonLexer).y1f = function () {
    var source = this.x1m();
    var cpos = this.s19_1;
    $l$loop_0: while (true) {
      cpos = this.y1m(cpos);
      if (cpos === -1)
        break $l$loop_0;
      var ch = charSequenceGet(source, cpos);
      if (ch === Char$__init__impl__fq95zl(32) || ch === Char$__init__impl__fq95zl(10) || ch === Char$__init__impl__fq95zl(13) || ch === Char$__init__impl__fq95zl(9)) {
        cpos = cpos + 1 | 0;
        continue $l$loop_0;
      }
      this.s19_1 = cpos;
      return charToTokenClass(ch);
    }
    this.s19_1 = cpos;
    return 10;
  };
  protoOf(AbstractJsonLexer).s1h = function (doConsume) {
    var current = this.a1n();
    current = this.y1m(current);
    var len = charSequenceLength(this.x1m()) - current | 0;
    if (len < 4 || current === -1)
      return false;
    var inductionVariable = 0;
    if (inductionVariable <= 3)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!(charCodeAt('null', i) === charSequenceGet(this.x1m(), current + i | 0)))
          return false;
      }
       while (inductionVariable <= 3);
    if (len > 4 && charToTokenClass(charSequenceGet(this.x1m(), current + 4 | 0)) === 0)
      return false;
    if (doConsume) {
      this.s19_1 = current + 4 | 0;
    }
    return true;
  };
  protoOf(AbstractJsonLexer).z1h = function (doConsume, $super) {
    doConsume = doConsume === VOID ? true : doConsume;
    return $super === VOID ? this.s1h(doConsume) : $super.s1h.call(this, doConsume);
  };
  protoOf(AbstractJsonLexer).t1h = function (isLenient) {
    var token = this.y1f();
    var tmp;
    if (isLenient) {
      if (!(token === 1) && !(token === 0))
        return null;
      tmp = this.b1g();
    } else {
      if (!(token === 1))
        return null;
      tmp = this.a1g();
    }
    var string = tmp;
    this.u19_1 = string;
    return string;
  };
  protoOf(AbstractJsonLexer).d1n = function () {
    this.u19_1 = null;
  };
  protoOf(AbstractJsonLexer).e1n = function (startPos, endPos) {
    // Inline function 'kotlin.text.substring' call
    var this_0 = this.x1m();
    return toString(charSequenceSubSequence(this_0, startPos, endPos));
  };
  protoOf(AbstractJsonLexer).a1g = function () {
    if (!(this.u19_1 == null)) {
      return AbstractJsonLexer$takePeeked(this);
    }
    return this.w1h();
  };
  protoOf(AbstractJsonLexer).consumeString2 = function (source, startPosition, current) {
    var currentPosition = current;
    var lastPosition = startPosition;
    var char = charSequenceGet(source, currentPosition);
    var usedAppend = false;
    while (!(char === Char$__init__impl__fq95zl(34))) {
      if (char === Char$__init__impl__fq95zl(92)) {
        usedAppend = true;
        currentPosition = this.y1m(AbstractJsonLexer$appendEscape(this, lastPosition, currentPosition));
        if (currentPosition === -1) {
          this.s1e('Unexpected EOF', currentPosition);
        }
        lastPosition = currentPosition;
      } else {
        currentPosition = currentPosition + 1 | 0;
        if (currentPosition >= charSequenceLength(source)) {
          usedAppend = true;
          this.w1m(lastPosition, currentPosition);
          currentPosition = this.y1m(currentPosition);
          if (currentPosition === -1) {
            this.s1e('Unexpected EOF', currentPosition);
          }
          lastPosition = currentPosition;
        }
      }
      char = charSequenceGet(source, currentPosition);
    }
    var tmp;
    if (!usedAppend) {
      tmp = this.e1n(lastPosition, currentPosition);
    } else {
      tmp = AbstractJsonLexer$decodedString(this, lastPosition, currentPosition);
    }
    var string = tmp;
    this.s19_1 = currentPosition + 1 | 0;
    return string;
  };
  protoOf(AbstractJsonLexer).x1h = function () {
    var result = this.b1g();
    if (result === 'null' && AbstractJsonLexer$wasUnquotedString(this)) {
      this.s1e("Unexpected 'null' value instead of string literal");
    }
    return result;
  };
  protoOf(AbstractJsonLexer).b1g = function () {
    if (!(this.u19_1 == null)) {
      return AbstractJsonLexer$takePeeked(this);
    }
    var current = this.a1n();
    if (current >= charSequenceLength(this.x1m()) || current === -1) {
      this.s1e('EOF', current);
    }
    var token = charToTokenClass(charSequenceGet(this.x1m(), current));
    if (token === 1) {
      return this.a1g();
    }
    if (!(token === 0)) {
      this.s1e('Expected beginning of the string, but got ' + toString_1(charSequenceGet(this.x1m(), current)));
    }
    var usedAppend = false;
    while (charToTokenClass(charSequenceGet(this.x1m(), current)) === 0) {
      current = current + 1 | 0;
      if (current >= charSequenceLength(this.x1m())) {
        usedAppend = true;
        this.w1m(this.s19_1, current);
        var eof = this.y1m(current);
        if (eof === -1) {
          this.s19_1 = current;
          return AbstractJsonLexer$decodedString(this, 0, 0);
        } else {
          current = eof;
        }
      }
    }
    var tmp;
    if (!usedAppend) {
      tmp = this.e1n(this.s19_1, current);
    } else {
      tmp = AbstractJsonLexer$decodedString(this, this.s19_1, current);
    }
    var result = tmp;
    this.s19_1 = current;
    return result;
  };
  protoOf(AbstractJsonLexer).w1m = function (fromIndex, toIndex) {
    this.v19_1.ec(this.x1m(), fromIndex, toIndex);
  };
  protoOf(AbstractJsonLexer).v1h = function (allowLenientStrings) {
    // Inline function 'kotlin.collections.mutableListOf' call
    var tokenStack = ArrayList$ArrayList_init_$Create$();
    var lastToken = this.y1f();
    if (!(lastToken === 8) && !(lastToken === 6)) {
      this.b1g();
      return Unit$instance;
    }
    $l$loop: while (true) {
      lastToken = this.y1f();
      if (lastToken === 1) {
        if (allowLenientStrings)
          this.b1g();
        else
          this.w1h();
        continue $l$loop;
      }
      var tmp0_subject = lastToken;
      if (tmp0_subject === 8 || tmp0_subject === 6) {
        tokenStack.c1(lastToken);
      } else if (tmp0_subject === 9) {
        if (!(last_0(tokenStack) === 8)) {
          this.s1e('found ] instead of }');
        }
        removeLast(tokenStack);
      } else if (tmp0_subject === 7) {
        if (!(last_0(tokenStack) === 6)) {
          this.s1e('found } instead of ]');
        }
        removeLast(tokenStack);
      } else if (tmp0_subject === 10) {
        this.s1e('Unexpected end of input due to malformed JSON during ignoring unknown keys');
      }
      this.d1g();
      if (tokenStack.e1() === 0)
        return Unit$instance;
    }
  };
  protoOf(AbstractJsonLexer).toString = function () {
    return "JsonReader(source='" + toString(this.x1m()) + "', currentPosition=" + this.s19_1 + ')';
  };
  protoOf(AbstractJsonLexer).u1h = function (key) {
    var processed = this.e1n(0, this.s19_1);
    var lastIndexOf_0 = lastIndexOf(processed, key);
    this.r1e("Encountered an unknown key '" + key + "'", lastIndexOf_0, "Use 'ignoreUnknownKeys = true' in 'Json {}' builder or '@JsonIgnoreUnknownKeys' annotation to ignore unknown keys.");
  };
  protoOf(AbstractJsonLexer).r1e = function (message, position, hint) {
    throw decodingExceptionOf_0(this, message, position, this.t19_1.g1f(), hint, this.x1m());
  };
  protoOf(AbstractJsonLexer).s1e = function (message, position, hint, $super) {
    position = position === VOID ? this.s19_1 : position;
    hint = hint === VOID ? null : hint;
    return $super === VOID ? this.r1e(message, position, hint) : $super.r1e.call(this, message, position, hint);
  };
  protoOf(AbstractJsonLexer).b1i = function () {
    var current = this.a1n();
    current = this.y1m(current);
    if (current >= charSequenceLength(this.x1m()) || current === -1) {
      this.s1e('EOF');
    }
    var tmp;
    if (charSequenceGet(this.x1m(), current) === Char$__init__impl__fq95zl(34)) {
      current = current + 1 | 0;
      if (current === charSequenceLength(this.x1m())) {
        this.s1e('EOF');
      }
      tmp = true;
    } else {
      tmp = false;
    }
    var hasQuotation = tmp;
    var accumulator = 0n;
    var exponentAccumulator = 0n;
    var isNegative = false;
    var isExponentPositive = false;
    var hasExponent = false;
    var start = current;
    $l$loop_4: while (!(current === charSequenceLength(this.x1m()))) {
      var ch = charSequenceGet(this.x1m(), current);
      if ((ch === Char$__init__impl__fq95zl(101) || ch === Char$__init__impl__fq95zl(69)) && !hasExponent) {
        if (current === start) {
          this.s1e("Unexpected symbol '" + toString_1(ch) + "' in numeric literal", current);
        }
        isExponentPositive = true;
        hasExponent = true;
        current = current + 1 | 0;
        continue $l$loop_4;
      }
      if (ch === Char$__init__impl__fq95zl(45) && hasExponent) {
        if (current === start) {
          this.s1e("Unexpected symbol '-' in numeric literal", current);
        }
        isExponentPositive = false;
        current = current + 1 | 0;
        continue $l$loop_4;
      }
      if (ch === Char$__init__impl__fq95zl(43) && hasExponent) {
        if (current === start) {
          this.s1e("Unexpected symbol '+' in numeric literal", current);
        }
        isExponentPositive = true;
        current = current + 1 | 0;
        continue $l$loop_4;
      }
      if (ch === Char$__init__impl__fq95zl(45)) {
        if (!(current === start)) {
          this.s1e("Unexpected symbol '-' in numeric literal", current);
        }
        isNegative = true;
        current = current + 1 | 0;
        continue $l$loop_4;
      }
      var token = charToTokenClass(ch);
      if (!(token === 0))
        break $l$loop_4;
      current = current + 1 | 0;
      var digit = Char$minus_impl_uffpsb(ch, Char$__init__impl__fq95zl(48));
      if (!(0 <= digit ? digit <= 9 : false)) {
        this.s1e("Unexpected symbol '" + toString_1(ch) + "' in numeric literal", current - 1 | 0);
      }
      if (hasExponent) {
        // Inline function 'kotlin.Long.times' call
        var this_0 = exponentAccumulator;
        // Inline function 'kotlin.Long.plus' call
        var this_1 = multiply(this_0, fromInt(10));
        exponentAccumulator = add(this_1, fromInt(digit));
        continue $l$loop_4;
      }
      // Inline function 'kotlin.Long.times' call
      var this_2 = accumulator;
      // Inline function 'kotlin.Long.minus' call
      var this_3 = multiply(this_2, fromInt(10));
      accumulator = subtract(this_3, fromInt(digit));
      if (accumulator > 0n) {
        this.s1e('Numeric value overflow');
      }
    }
    var hasChars = !(current === start);
    if (start === current || (isNegative && start === (current - 1 | 0))) {
      this.s1e('Expected numeric literal', current);
    }
    if (hasQuotation) {
      if (!hasChars) {
        this.s1e('EOF');
      }
      if (!(charSequenceGet(this.x1m(), current) === Char$__init__impl__fq95zl(34))) {
        this.s1e('Expected closing quotation mark', current);
      }
      current = current + 1 | 0;
    }
    this.s19_1 = current;
    if (hasExponent) {
      var doubleAccumulator = toNumber(accumulator) * AbstractJsonLexer$consumeNumericLiteral$calculateExponent(exponentAccumulator, isExponentPositive);
      if (doubleAccumulator > toNumber(9223372036854775807n) || doubleAccumulator < toNumber(-9223372036854775808n)) {
        this.s1e('Numeric value overflow');
      }
      // Inline function 'kotlin.math.floor' call
      if (!(Math.floor(doubleAccumulator) === doubleAccumulator)) {
        this.s1e("Can't convert " + doubleAccumulator + ' to Long');
      }
      accumulator = numberToLong(doubleAccumulator);
    }
    var tmp_0;
    if (isNegative) {
      tmp_0 = accumulator;
    } else if (!(accumulator === -9223372036854775808n)) {
      tmp_0 = negate(accumulator);
    } else {
      this.s1e('Numeric value overflow');
    }
    return tmp_0;
  };
  protoOf(AbstractJsonLexer).a1c = function () {
    var result = this.b1i();
    var next = this.d1g();
    if (!(next === 10)) {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.fail' call
      var expected = tokenDescription(10);
      var position = true && this.s19_1 > 0 ? this.s19_1 - 1 | 0 : this.s19_1;
      var s = this.s19_1 === charSequenceLength(this.x1m()) || position < 0 ? 'EOF' : toString_1(charSequenceGet(this.x1m(), position));
      var tmp$ret$1 = "Expected input to contain a single valid number, but got '" + s + "' after it";
      this.s1e(tmp$ret$1, position);
    }
    return result;
  };
  protoOf(AbstractJsonLexer).a1i = function () {
    var current = this.a1n();
    if (current === charSequenceLength(this.x1m())) {
      this.s1e('EOF');
    }
    var tmp;
    if (charSequenceGet(this.x1m(), current) === Char$__init__impl__fq95zl(34)) {
      current = current + 1 | 0;
      tmp = true;
    } else {
      tmp = false;
    }
    var hasQuotation = tmp;
    var result = consumeBoolean2(this, current);
    if (hasQuotation) {
      if (this.s19_1 === charSequenceLength(this.x1m())) {
        this.s1e('EOF');
      }
      if (!(charSequenceGet(this.x1m(), this.s19_1) === Char$__init__impl__fq95zl(34))) {
        this.s1e('Expected closing quotation mark');
      }
      this.s19_1 = this.s19_1 + 1 | 0;
    }
    return result;
  };
  function tokenDescription(token) {
    return token === 1 ? "quotation mark '\"'" : token === 2 ? "string escape sequence '\\'" : token === 4 ? "comma ','" : token === 5 ? "colon ':'" : token === 6 ? "start of the object '{'" : token === 7 ? "end of the object '}'" : token === 8 ? "start of the array '['" : token === 9 ? "end of the array ']'" : token === 10 ? 'end of the input' : token === 127 ? 'invalid token' : 'valid token';
  }
  function charToTokenClass(c) {
    var tmp;
    // Inline function 'kotlin.code' call
    if (Char$toInt_impl_972ymf(c) < 126) {
      // Inline function 'kotlin.code' call
      tmp = CharMappings$getInstance().g1n_1[Char$toInt_impl_972ymf(c)];
    } else {
      tmp = 0;
    }
    return tmp;
  }
  function escapeToChar(c) {
    return c < 117 ? CharMappings$getInstance().f1n_1[c] : Char$__init__impl__fq95zl(0);
  }
  var CharMappings$instance;
  function CharMappings$getInstance() {
    if (CharMappings$instance == null)
      new CharMappings();
    return CharMappings$instance;
  }
  function CharMappings$initEscape($this) {
    var inductionVariable = 0;
    if (inductionVariable <= 31)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        CharMappings$initC2ESC($this, i, Char$__init__impl__fq95zl(117));
      }
       while (inductionVariable <= 31);
    CharMappings$initC2ESC($this, 8, Char$__init__impl__fq95zl(98));
    CharMappings$initC2ESC($this, 9, Char$__init__impl__fq95zl(116));
    CharMappings$initC2ESC($this, 10, Char$__init__impl__fq95zl(110));
    CharMappings$initC2ESC($this, 12, Char$__init__impl__fq95zl(102));
    CharMappings$initC2ESC($this, 13, Char$__init__impl__fq95zl(114));
    CharMappings$initC2ESC_0($this, Char$__init__impl__fq95zl(47), Char$__init__impl__fq95zl(47));
    CharMappings$initC2ESC_0($this, Char$__init__impl__fq95zl(34), Char$__init__impl__fq95zl(34));
    CharMappings$initC2ESC_0($this, Char$__init__impl__fq95zl(92), Char$__init__impl__fq95zl(92));
  }
  function CharMappings$initCharToToken($this) {
    var inductionVariable = 0;
    if (inductionVariable <= 32)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        CharMappings$initC2TC($this, i, 127);
      }
       while (inductionVariable <= 32);
    CharMappings$initC2TC($this, 9, 3);
    CharMappings$initC2TC($this, 10, 3);
    CharMappings$initC2TC($this, 13, 3);
    CharMappings$initC2TC($this, 32, 3);
    CharMappings$initC2TC_0($this, Char$__init__impl__fq95zl(44), 4);
    CharMappings$initC2TC_0($this, Char$__init__impl__fq95zl(58), 5);
    CharMappings$initC2TC_0($this, Char$__init__impl__fq95zl(123), 6);
    CharMappings$initC2TC_0($this, Char$__init__impl__fq95zl(125), 7);
    CharMappings$initC2TC_0($this, Char$__init__impl__fq95zl(91), 8);
    CharMappings$initC2TC_0($this, Char$__init__impl__fq95zl(93), 9);
    CharMappings$initC2TC_0($this, Char$__init__impl__fq95zl(34), 1);
    CharMappings$initC2TC_0($this, Char$__init__impl__fq95zl(92), 2);
  }
  function CharMappings$initC2ESC($this, c, esc) {
    if (!(esc === Char$__init__impl__fq95zl(117))) {
      // Inline function 'kotlin.code' call
      var tmp$ret$0 = Char$toInt_impl_972ymf(esc);
      $this.f1n_1[tmp$ret$0] = numberToChar(c);
    }
  }
  function CharMappings$initC2ESC_0($this, c, esc) {
    // Inline function 'kotlin.code' call
    var tmp$ret$0 = Char$toInt_impl_972ymf(c);
    return CharMappings$initC2ESC($this, tmp$ret$0, esc);
  }
  function CharMappings$initC2TC($this, c, cl) {
    $this.g1n_1[c] = cl;
  }
  function CharMappings$initC2TC_0($this, c, cl) {
    // Inline function 'kotlin.code' call
    var tmp$ret$0 = Char$toInt_impl_972ymf(c);
    return CharMappings$initC2TC($this, tmp$ret$0, cl);
  }
  function CharMappings() {
    CharMappings$instance = this;
    this.f1n_1 = charArray(117);
    this.g1n_1 = new Int8Array(126);
    CharMappings$initEscape(this);
    CharMappings$initCharToToken(this);
  }
  function StringJsonLexerWithComments(source, configuration) {
    StringJsonLexer.call(this, source, configuration);
  }
  protoOf(StringJsonLexerWithComments).d1g = function () {
    var source = this.x1m();
    var cpos = this.a1n();
    if (cpos >= source.length || cpos === -1)
      return 10;
    this.s19_1 = cpos + 1 | 0;
    return charToTokenClass(charCodeAt(source, cpos));
  };
  protoOf(StringJsonLexerWithComments).z1f = function () {
    var current = this.a1n();
    if (current >= this.x1m().length || current === -1)
      return false;
    return this.b1n(charCodeAt(this.x1m(), current));
  };
  protoOf(StringJsonLexerWithComments).q1h = function (expected) {
    var source = this.x1m();
    var current = this.a1n();
    if (current >= source.length || current === -1) {
      this.s19_1 = -1;
      this.c1n(expected);
    }
    var c = charCodeAt(source, current);
    this.s19_1 = current + 1 | 0;
    if (c === expected)
      return Unit$instance;
    else {
      this.c1n(expected);
    }
  };
  protoOf(StringJsonLexerWithComments).y1f = function () {
    var source = this.x1m();
    var cpos = this.a1n();
    if (cpos >= source.length || cpos === -1)
      return 10;
    this.s19_1 = cpos;
    return charToTokenClass(charCodeAt(source, cpos));
  };
  protoOf(StringJsonLexerWithComments).a1n = function () {
    var current = this.s19_1;
    if (current === -1)
      return current;
    var source = this.x1m();
    $l$loop_1: while (current < source.length) {
      var c = charCodeAt(source, current);
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.isWs' call
      if (c === Char$__init__impl__fq95zl(32) || c === Char$__init__impl__fq95zl(10) || c === Char$__init__impl__fq95zl(13) || c === Char$__init__impl__fq95zl(9)) {
        current = current + 1 | 0;
        continue $l$loop_1;
      }
      if (c === Char$__init__impl__fq95zl(47) && (current + 1 | 0) < source.length) {
        var tmp0_subject = charCodeAt(source, current + 1 | 0);
        if (tmp0_subject === Char$__init__impl__fq95zl(47)) {
          current = indexOf_0(source, Char$__init__impl__fq95zl(10), current + 2 | 0);
          if (current === -1) {
            current = source.length;
          } else {
            current = current + 1 | 0;
          }
          continue $l$loop_1;
        } else if (tmp0_subject === Char$__init__impl__fq95zl(42)) {
          current = indexOf(source, '*/', current + 2 | 0);
          if (current === -1) {
            this.s19_1 = source.length;
            this.s1e('Expected end of the block comment: "*/", but had EOF instead');
          } else {
            current = current + 2 | 0;
          }
          continue $l$loop_1;
        }
      }
      break $l$loop_1;
    }
    this.s19_1 = current;
    return current;
  };
  function StringJsonLexer(source, configuration) {
    AbstractJsonLexer.call(this, configuration);
    this.s1n_1 = source;
  }
  protoOf(StringJsonLexer).x1m = function () {
    return this.s1n_1;
  };
  protoOf(StringJsonLexer).y1m = function (position) {
    return position < this.x1m().length ? position : -1;
  };
  protoOf(StringJsonLexer).d1g = function () {
    var source = this.x1m();
    var cpos = this.s19_1;
    $l$loop: while (!(cpos === -1) && cpos < source.length) {
      var _unary__edvuaz = cpos;
      cpos = _unary__edvuaz + 1 | 0;
      var c = charCodeAt(source, _unary__edvuaz);
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.isWs' call
      if (c === Char$__init__impl__fq95zl(32) || c === Char$__init__impl__fq95zl(10) || c === Char$__init__impl__fq95zl(13) || c === Char$__init__impl__fq95zl(9))
        continue $l$loop;
      this.s19_1 = cpos;
      return charToTokenClass(c);
    }
    this.s19_1 = source.length;
    return 10;
  };
  protoOf(StringJsonLexer).z1f = function () {
    var current = this.s19_1;
    if (current === -1)
      return false;
    var source = this.x1m();
    $l$loop: while (current < source.length) {
      var c = charCodeAt(source, current);
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.isWs' call
      if (c === Char$__init__impl__fq95zl(32) || c === Char$__init__impl__fq95zl(10) || c === Char$__init__impl__fq95zl(13) || c === Char$__init__impl__fq95zl(9)) {
        current = current + 1 | 0;
        continue $l$loop;
      }
      this.s19_1 = current;
      return this.b1n(c);
    }
    this.s19_1 = current;
    return false;
  };
  protoOf(StringJsonLexer).a1n = function () {
    var current = this.s19_1;
    if (current === -1)
      return current;
    var source = this.x1m();
    $l$loop: while (current < source.length) {
      var c = charCodeAt(source, current);
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.isWs' call
      if (c === Char$__init__impl__fq95zl(32) || c === Char$__init__impl__fq95zl(10) || c === Char$__init__impl__fq95zl(13) || c === Char$__init__impl__fq95zl(9)) {
        current = current + 1 | 0;
      } else {
        break $l$loop;
      }
    }
    this.s19_1 = current;
    return current;
  };
  protoOf(StringJsonLexer).q1h = function (expected) {
    if (this.s19_1 === -1) {
      this.c1n(expected);
    }
    var source = this.x1m();
    var cpos = this.s19_1;
    $l$loop: while (cpos < source.length) {
      var _unary__edvuaz = cpos;
      cpos = _unary__edvuaz + 1 | 0;
      var c = charCodeAt(source, _unary__edvuaz);
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.isWs' call
      if (c === Char$__init__impl__fq95zl(32) || c === Char$__init__impl__fq95zl(10) || c === Char$__init__impl__fq95zl(13) || c === Char$__init__impl__fq95zl(9))
        continue $l$loop;
      this.s19_1 = cpos;
      if (c === expected)
        return Unit$instance;
      this.c1n(expected);
    }
    this.s19_1 = -1;
    this.c1n(expected);
  };
  protoOf(StringJsonLexer).w1h = function () {
    this.q1h(Char$__init__impl__fq95zl(34));
    var current = this.s19_1;
    var closingQuote = indexOf_0(this.x1m(), Char$__init__impl__fq95zl(34), current);
    if (closingQuote === -1) {
      this.b1g();
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.fail' call
      var expected = tokenDescription(1);
      var position = false && this.s19_1 > 0 ? this.s19_1 - 1 | 0 : this.s19_1;
      var s = this.s19_1 === charSequenceLength(this.x1m()) || position < 0 ? 'EOF' : toString_1(charSequenceGet(this.x1m(), position));
      var tmp$ret$1 = 'Expected ' + expected + ", but had '" + s + "' instead";
      this.s1e(tmp$ret$1, position);
    }
    var inductionVariable = current;
    if (inductionVariable < closingQuote)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (charCodeAt(this.x1m(), i) === Char$__init__impl__fq95zl(92)) {
          return this.consumeString2(this.x1m(), this.s19_1, i);
        }
      }
       while (inductionVariable < closingQuote);
    this.s19_1 = closingQuote + 1 | 0;
    return substring(this.x1m(), current, closingQuote);
  };
  protoOf(StringJsonLexer).y1h = function (keyToMatch, isLenient) {
    var positionSnapshot = this.s19_1;
    try {
      if (!(this.d1g() === 6))
        return null;
      var firstKey = this.t1h(isLenient);
      if (!(firstKey === keyToMatch))
        return null;
      this.d1n();
      if (!(this.d1g() === 5))
        return null;
      return this.t1h(isLenient);
    }finally {
      this.s19_1 = positionSnapshot;
      this.d1n();
    }
  };
  function StringJsonLexer_0(json, source) {
    return !json.z18_1.h1b_1 ? new StringJsonLexer(source, json.z18_1) : new StringJsonLexerWithComments(source, json.z18_1);
  }
  function get_schemaCache(_this__u8e3s4) {
    return _this__u8e3s4.b19_1;
  }
  function StringJsonWriter() {
    this.h19_1 = StringBuilder$StringBuilder_init_$Create$(128);
  }
  protoOf(StringJsonWriter).w1d = function (value) {
    this.h19_1.ic(value);
  };
  protoOf(StringJsonWriter).q1d = function (char) {
    this.h19_1.s(char);
  };
  protoOf(StringJsonWriter).s1d = function (text) {
    this.h19_1.q(text);
  };
  protoOf(StringJsonWriter).c1e = function (text) {
    printQuoted(this.h19_1, text);
  };
  protoOf(StringJsonWriter).i19 = function () {
    this.h19_1.lc();
  };
  protoOf(StringJsonWriter).toString = function () {
    return this.h19_1.toString();
  };
  function createMapForCache(initialCapacity) {
    return HashMap$HashMap_init_$Create$(initialCapacity);
  }
  //region block: post-declaration
  protoOf(defer$1).ep = get_isNullable;
  protoOf(defer$1).np = get_isInline;
  protoOf(defer$1).pp = get_annotations;
  defineProp(protoOf(JsonException), 'message', function () {
    return this.e();
  });
  protoOf(JsonSerializersModuleValidator).g18 = contextual;
  //endregion
  //region block: init
  Json$static_init_state = 1;
  JsonImpl$static_init_state = 1;
  ClassDiscriminatorMode$static_init_state = 1;
  JsonElement$Companion$instance = new JsonElement$Companion();
  JsonPrimitive$Companion$instance = new JsonPrimitive$Companion();
  JsonObject$Companion$instance = new JsonObject$Companion();
  JsonArray$Companion$instance = new JsonArray$Companion();
  properties_initialized_JsonElement_kt_abxy8s = 1;
  JsonNamingStrategy$static_init_state = 1;
  properties_initialized_JsonNamesMap_kt_ljpf42 = 1;
  JsonPath$Tombstone$instance = new JsonPath$Tombstone();
  JsonPath$RedactedKey$instance = new JsonPath$RedactedKey();
  LexerMode$static_init_state = 1;
  StreamingJsonDecoder$static_init_state = 1;
  JsonDecoderForUnsignedTypes$static_init_state = 1;
  properties_initialized_StreamingJsonEncoder_kt_6ifwwk = 1;
  properties_initialized_StringOps_kt_wzaea7 = 1;
  AbstractJsonTreeDecoder$static_init_state = 1;
  JsonTreeDecoder$static_init_state = 1;
  JsonTreeListDecoder$static_init_state = 1;
  JsonPrimitiveDecoder$static_init_state = 1;
  JsonTreeMapDecoder$static_init_state = 1;
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = JsonElementSerializer$getInstance;
  _.$_$.b = JsonNamingStrategy$Builtins$getInstance;
  _.$_$.c = JsonNull$getInstance;
  _.$_$.d = JsonArray;
  _.$_$.e = JsonDecoder;
  _.$_$.f = JsonEncoder;
  _.$_$.g = JsonObjectBuilder;
  _.$_$.h = JsonObject;
  _.$_$.i = JsonPrimitive_0;
  _.$_$.j = JsonPrimitive;
  _.$_$.k = Json_0;
  _.$_$.l = get_boolean;
  _.$_$.m = get_booleanOrNull;
  _.$_$.n = get_double;
  _.$_$.o = get_doubleOrNull;
  _.$_$.p = get_float;
  _.$_$.q = get_floatOrNull;
  _.$_$.r = get_int;
  _.$_$.s = get_intOrNull;
  _.$_$.t = get_jsonObject;
  _.$_$.u = get_jsonPrimitive;
  _.$_$.v = get_long;
  _.$_$.w = get_longOrNull;
  _.$_$.x = put;
  //endregion
  return _;
}));

//# sourceMappingURL=kotlinx-serialization-kotlinx-serialization-json.js.map
