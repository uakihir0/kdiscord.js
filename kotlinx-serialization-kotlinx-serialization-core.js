(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'kotlinx-serialization-kotlinx-serialization-core'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'kotlinx-serialization-kotlinx-serialization-core'.");
    }
    globalThis['kotlinx-serialization-kotlinx-serialization-core'] = factory(typeof globalThis['kotlinx-serialization-kotlinx-serialization-core'] === 'undefined' ? {} : globalThis['kotlinx-serialization-kotlinx-serialization-core'], globalThis['kotlin-kotlin-stdlib']);
  }
}(function (_, kotlin_kotlin) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var protoOf = kotlin_kotlin.$_$.bc;
  var initMetadataForInterface = kotlin_kotlin.$_$.gb;
  var VOID = kotlin_kotlin.$_$.c;
  var getKClassFromExpression = kotlin_kotlin.$_$.uc;
  var StringCompanionObject$instance = kotlin_kotlin.$_$.q2;
  var Unit$instance = kotlin_kotlin.$_$.d3;
  var constructCallableReference = kotlin_kotlin.$_$.ta;
  var emptyList = kotlin_kotlin.$_$.v6;
  var LazyThreadSafetyMode$PUBLICATION$getInstance = kotlin_kotlin.$_$.g2;
  var lazy = kotlin_kotlin.$_$.ah;
  var KProperty1 = kotlin_kotlin.$_$.ad;
  var getPropertyCallableRef = kotlin_kotlin.$_$.za;
  var toString = kotlin_kotlin.$_$.fc;
  var initMetadataForClass = kotlin_kotlin.$_$.cb;
  var objectCreate = kotlin_kotlin.$_$.ac;
  var captureStack = kotlin_kotlin.$_$.la;
  var IllegalArgumentException$IllegalArgumentException_init_$Init$ = kotlin_kotlin.$_$.k4;
  var IllegalArgumentException$IllegalArgumentException_init_$Init$_0 = kotlin_kotlin.$_$.m4;
  var IllegalArgumentException$IllegalArgumentException_init_$Init$_1 = kotlin_kotlin.$_$.o4;
  var IllegalArgumentException = kotlin_kotlin.$_$.yf;
  var collectionSizeOrDefault = kotlin_kotlin.$_$.b6;
  var ArrayList$ArrayList_init_$Create$ = kotlin_kotlin.$_$.h3;
  var Result$__get_value__impl__988e58 = kotlin_kotlin.$_$.s;
  var Result$__get_isFailure__impl__57ml9p = kotlin_kotlin.$_$.r;
  var THROW_CCE = kotlin_kotlin.$_$.eg;
  var isInterface = kotlin_kotlin.$_$.rb;
  var ensureNotNull = kotlin_kotlin.$_$.vg;
  var KClass = kotlin_kotlin.$_$.xc;
  var Triple = kotlin_kotlin.$_$.fg;
  var getKClass = kotlin_kotlin.$_$.vc;
  var Pair = kotlin_kotlin.$_$.bg;
  var Map$Entry = kotlin_kotlin.$_$.o5;
  var KtMap = kotlin_kotlin.$_$.p5;
  var KtMutableMap = kotlin_kotlin.$_$.s5;
  var LinkedHashMap = kotlin_kotlin.$_$.l5;
  var HashMap = kotlin_kotlin.$_$.j5;
  var KtSet = kotlin_kotlin.$_$.u5;
  var KtMutableSet = kotlin_kotlin.$_$.t5;
  var LinkedHashSet = kotlin_kotlin.$_$.m5;
  var HashSet = kotlin_kotlin.$_$.k5;
  var Collection = kotlin_kotlin.$_$.i5;
  var KtList = kotlin_kotlin.$_$.n5;
  var KtMutableList = kotlin_kotlin.$_$.q5;
  var ArrayList = kotlin_kotlin.$_$.h5;
  var copyToArray = kotlin_kotlin.$_$.s6;
  var Result = kotlin_kotlin.$_$.cg;
  var staticInitializationFailureWithClassName = kotlin_kotlin.$_$.cc;
  var staticInitializationFailure = kotlin_kotlin.$_$.m9;
  var equals = kotlin_kotlin.$_$.va;
  var getStringHashCode = kotlin_kotlin.$_$.ab;
  var isBlank = kotlin_kotlin.$_$.rd;
  var IllegalArgumentException$IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.n4;
  var toList = kotlin_kotlin.$_$.h8;
  var ArrayList$ArrayList_init_$Create$_0 = kotlin_kotlin.$_$.i3;
  var HashSet$HashSet_init_$Create$ = kotlin_kotlin.$_$.o3;
  var toHashSet = kotlin_kotlin.$_$.e8;
  var toBooleanArray = kotlin_kotlin.$_$.c8;
  var withIndex = kotlin_kotlin.$_$.o8;
  var to = kotlin_kotlin.$_$.gh;
  var toMap = kotlin_kotlin.$_$.j8;
  var lazy_0 = kotlin_kotlin.$_$.bh;
  var contentEquals = kotlin_kotlin.$_$.d6;
  var initMetadataForObject = kotlin_kotlin.$_$.ib;
  var Char = kotlin_kotlin.$_$.qf;
  var Duration$toIsoString_impl_5nxjoi = kotlin_kotlin.$_$.g;
  var Duration = kotlin_kotlin.$_$.kf;
  var Duration$Companion$getInstance = kotlin_kotlin.$_$.t2;
  var Instant = kotlin_kotlin.$_$.lf;
  var Instant$Companion$getInstance = kotlin_kotlin.$_$.u2;
  var Uuid = kotlin_kotlin.$_$.nf;
  var Uuid$Companion$getInstance = kotlin_kotlin.$_$.v2;
  var toIntOrNull = kotlin_kotlin.$_$.we;
  var hashCode = kotlin_kotlin.$_$.bb;
  var IllegalStateException$IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.r4;
  var IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$ = kotlin_kotlin.$_$.u4;
  var isArray = kotlin_kotlin.$_$.jb;
  var arrayIterator = kotlin_kotlin.$_$.ja;
  var coerceAtLeast = kotlin_kotlin.$_$.kc;
  var addAll = kotlin_kotlin.$_$.v5;
  var ArrayList$ArrayList_init_$Create$_1 = kotlin_kotlin.$_$.j3;
  var HashSet$HashSet_init_$Create$_0 = kotlin_kotlin.$_$.p3;
  var LinkedHashSet$LinkedHashSet_init_$Create$ = kotlin_kotlin.$_$.u3;
  var LinkedHashSet$LinkedHashSet_init_$Create$_0 = kotlin_kotlin.$_$.v3;
  var HashMap$HashMap_init_$Create$ = kotlin_kotlin.$_$.l3;
  var HashMap$HashMap_init_$Create$_0 = kotlin_kotlin.$_$.m3;
  var LinkedHashMap$LinkedHashMap_init_$Create$ = kotlin_kotlin.$_$.r3;
  var LinkedHashMap$LinkedHashMap_init_$Create$_0 = kotlin_kotlin.$_$.s3;
  var HashSet$HashSet_init_$Create$_1 = kotlin_kotlin.$_$.n3;
  var LinkedHashSet$LinkedHashSet_init_$Create$_1 = kotlin_kotlin.$_$.t3;
  var until = kotlin_kotlin.$_$.pc;
  var step = kotlin_kotlin.$_$.oc;
  var getValue = kotlin_kotlin.$_$.d7;
  var HashMap$HashMap_init_$Create$_1 = kotlin_kotlin.$_$.k3;
  var LinkedHashMap$LinkedHashMap_init_$Create$_1 = kotlin_kotlin.$_$.q3;
  var initMetadataForCompanion = kotlin_kotlin.$_$.db;
  var get_lastIndex = kotlin_kotlin.$_$.j7;
  var shiftLeft = kotlin_kotlin.$_$.ca;
  var countTrailingZeroBits = kotlin_kotlin.$_$.tg;
  var indexOf = kotlin_kotlin.$_$.e7;
  var contentToString = kotlin_kotlin.$_$.h6;
  var Enum = kotlin_kotlin.$_$.vf;
  var joinToString = kotlin_kotlin.$_$.h7;
  var toString_0 = kotlin_kotlin.$_$.fh;
  var KTypeParameter = kotlin_kotlin.$_$.bd;
  var booleanArray = kotlin_kotlin.$_$.ka;
  var emptyMap = kotlin_kotlin.$_$.w6;
  var contentHashCode = kotlin_kotlin.$_$.g6;
  var Char$Companion$getInstance = kotlin_kotlin.$_$.w2;
  var isCharArray = kotlin_kotlin.$_$.mb;
  var copyOf = kotlin_kotlin.$_$.m6;
  var DoubleCompanionObject$instance = kotlin_kotlin.$_$.m2;
  var isDoubleArray = kotlin_kotlin.$_$.ob;
  var copyOf_0 = kotlin_kotlin.$_$.o6;
  var FloatCompanionObject$instance = kotlin_kotlin.$_$.n2;
  var isFloatArray = kotlin_kotlin.$_$.pb;
  var copyOf_1 = kotlin_kotlin.$_$.p6;
  var Long$Companion$instance = kotlin_kotlin.$_$.x2;
  var isLongArray = kotlin_kotlin.$_$.x9;
  var copyOf_2 = kotlin_kotlin.$_$.k6;
  var ULong$Companion$getInstance = kotlin_kotlin.$_$.b3;
  var ULongArray$__get_size__impl__iuihob = kotlin_kotlin.$_$.s1;
  var ULongArray = kotlin_kotlin.$_$.kg;
  var ULongArray$__get_storage__impl__wn23jt = kotlin_kotlin.$_$.t1;
  var ULongArray$__init__impl__fz0jjx = kotlin_kotlin.$_$.p1;
  var ULong$__init__impl__fjierw = kotlin_kotlin.$_$.l1;
  var ULongArray$get_impl_9mm87h = kotlin_kotlin.$_$.q1;
  var ULong$__get_data__impl__cmi1vp = kotlin_kotlin.$_$.m1;
  var IntCompanionObject$instance = kotlin_kotlin.$_$.o2;
  var isIntArray = kotlin_kotlin.$_$.qb;
  var copyOf_3 = kotlin_kotlin.$_$.r6;
  var UInt$Companion$getInstance = kotlin_kotlin.$_$.a3;
  var UIntArray$__get_size__impl__b1m232 = kotlin_kotlin.$_$.j1;
  var UIntArray = kotlin_kotlin.$_$.ig;
  var UIntArray$__get_storage__impl__setvsg = kotlin_kotlin.$_$.k1;
  var UIntArray$__init__impl__z8af7q = kotlin_kotlin.$_$.g1;
  var UInt$__init__impl__unqkj9 = kotlin_kotlin.$_$.c1;
  var UIntArray$get_impl_5hlxjw = kotlin_kotlin.$_$.h1;
  var UInt$__get_data__impl__yvdep0 = kotlin_kotlin.$_$.d1;
  var ShortCompanionObject$instance = kotlin_kotlin.$_$.p2;
  var isShortArray = kotlin_kotlin.$_$.tb;
  var copyOf_4 = kotlin_kotlin.$_$.j6;
  var UShort$Companion$getInstance = kotlin_kotlin.$_$.c3;
  var UShortArray$__get_size__impl__gijssl = kotlin_kotlin.$_$.b2;
  var UShortArray = kotlin_kotlin.$_$.mg;
  var UShortArray$__get_storage__impl__odbr99 = kotlin_kotlin.$_$.c2;
  var UShortArray$__init__impl__g8f5o3 = kotlin_kotlin.$_$.y1;
  var UShort$__init__impl__7pn4oy = kotlin_kotlin.$_$.u1;
  var UShortArray$get_impl_hghiaf = kotlin_kotlin.$_$.z1;
  var UShort$__get_data__impl__lsr6bz = kotlin_kotlin.$_$.v1;
  var ByteCompanionObject$instance = kotlin_kotlin.$_$.l2;
  var isByteArray = kotlin_kotlin.$_$.lb;
  var copyOf_5 = kotlin_kotlin.$_$.n6;
  var UByte$Companion$getInstance = kotlin_kotlin.$_$.z2;
  var UByteArray$__get_size__impl__g71o8f = kotlin_kotlin.$_$.a1;
  var UByteArray = kotlin_kotlin.$_$.gg;
  var UByteArray$__get_storage__impl__n13fgz = kotlin_kotlin.$_$.b1;
  var UByteArray$__init__impl__r6hmvd = kotlin_kotlin.$_$.w;
  var UByte$__init__impl__jlrdug = kotlin_kotlin.$_$.t;
  var UByteArray$get_impl_5kd94x = kotlin_kotlin.$_$.y;
  var UByte$__get_data__impl__8eji49 = kotlin_kotlin.$_$.u;
  var BooleanCompanionObject$instance = kotlin_kotlin.$_$.k2;
  var isBooleanArray = kotlin_kotlin.$_$.kb;
  var copyOf_6 = kotlin_kotlin.$_$.l6;
  var charArray = kotlin_kotlin.$_$.na;
  var ULongArray$__init__impl__fz0jjx_0 = kotlin_kotlin.$_$.o1;
  var ULongArray$set_impl_iwotcp = kotlin_kotlin.$_$.r1;
  var UIntArray$__init__impl__z8af7q_0 = kotlin_kotlin.$_$.f1;
  var UIntArray$set_impl_3sgnlc = kotlin_kotlin.$_$.i1;
  var UShortArray$__init__impl__g8f5o3_0 = kotlin_kotlin.$_$.x1;
  var UShortArray$set_impl_qqk3fn = kotlin_kotlin.$_$.a2;
  var UByteArray$__init__impl__r6hmvd_0 = kotlin_kotlin.$_$.x;
  var UByteArray$set_impl_eufua5 = kotlin_kotlin.$_$.z;
  var trimIndent = kotlin_kotlin.$_$.hf;
  var Unit = kotlin_kotlin.$_$.og;
  var charSequenceLength = kotlin_kotlin.$_$.qa;
  var lastOrNull = kotlin_kotlin.$_$.l7;
  var get_lastIndex_0 = kotlin_kotlin.$_$.k7;
  var last = kotlin_kotlin.$_$.m7;
  var ULong = kotlin_kotlin.$_$.lg;
  var UInt = kotlin_kotlin.$_$.jg;
  var UByte = kotlin_kotlin.$_$.hg;
  var UShort = kotlin_kotlin.$_$.ng;
  var noWhenBranchMatchedException = kotlin_kotlin.$_$.ch;
  var asSequence = kotlin_kotlin.$_$.z5;
  var get_js = kotlin_kotlin.$_$.vb;
  var PrimitiveClasses$getInstance = kotlin_kotlin.$_$.s2;
  var findAssociatedObject = kotlin_kotlin.$_$.b;
  var get_indices = kotlin_kotlin.$_$.g7;
  var get_indices_0 = kotlin_kotlin.$_$.f7;
  var mapOf = kotlin_kotlin.$_$.q7;
  var Result$Companion$instance = kotlin_kotlin.$_$.y2;
  var Result$__init__impl__6qmjmw = kotlin_kotlin.$_$.p;
  var createFailure = kotlin_kotlin.$_$.ug;
  //endregion
  //region block: pre-declaration
  initMetadataForInterface(SerializationStrategy, 'SerializationStrategy');
  initMetadataForInterface(DeserializationStrategy, 'DeserializationStrategy');
  initMetadataForInterface(KSerializer, 'KSerializer', VOID, VOID, [SerializationStrategy, DeserializationStrategy]);
  initMetadataForClass(AbstractPolymorphicSerializer, 'AbstractPolymorphicSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(PolymorphicSerializer, 'PolymorphicSerializer', VOID, AbstractPolymorphicSerializer);
  initMetadataForClass(SerializationException, 'SerializationException', SerializationException$SerializationException_init_$Create$, IllegalArgumentException);
  initMetadataForClass(UnknownFieldException, 'UnknownFieldException', VOID, SerializationException);
  initMetadataForClass(MissingFieldException, 'MissingFieldException', VOID, SerializationException);
  function get_isNullable() {
    return false;
  }
  function get_isInline() {
    return false;
  }
  function get_annotations() {
    return emptyList();
  }
  initMetadataForInterface(SerialDescriptor, 'SerialDescriptor');
  initMetadataForClass(ContextDescriptor, 'ContextDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForClass(elementNames$1);
  initMetadataForClass(elementNames$$inlined$Iterable$1);
  initMetadataForClass(elementDescriptors$1);
  initMetadataForClass(elementDescriptors$$inlined$Iterable$1);
  initMetadataForClass(ClassSerialDescriptorBuilder, 'ClassSerialDescriptorBuilder');
  initMetadataForInterface(CachedNames, 'CachedNames');
  initMetadataForClass(SerialDescriptorImpl, 'SerialDescriptorImpl', VOID, VOID, [SerialDescriptor, CachedNames]);
  initMetadataForClass(SerialKind, 'SerialKind');
  initMetadataForClass(PolymorphicKind, 'PolymorphicKind', VOID, SerialKind);
  initMetadataForObject(PolymorphicKind$SEALED, 'SEALED', VOID, PolymorphicKind);
  initMetadataForObject(PolymorphicKind$OPEN, 'OPEN', VOID, PolymorphicKind);
  initMetadataForClass(PrimitiveKind, 'PrimitiveKind', VOID, SerialKind);
  initMetadataForObject(PrimitiveKind$BOOLEAN, 'BOOLEAN', VOID, PrimitiveKind);
  initMetadataForObject(PrimitiveKind$BYTE, 'BYTE', VOID, PrimitiveKind);
  initMetadataForObject(PrimitiveKind$CHAR, 'CHAR', VOID, PrimitiveKind);
  initMetadataForObject(PrimitiveKind$SHORT, 'SHORT', VOID, PrimitiveKind);
  initMetadataForObject(PrimitiveKind$INT, 'INT', VOID, PrimitiveKind);
  initMetadataForObject(PrimitiveKind$LONG, 'LONG', VOID, PrimitiveKind);
  initMetadataForObject(PrimitiveKind$FLOAT, 'FLOAT', VOID, PrimitiveKind);
  initMetadataForObject(PrimitiveKind$DOUBLE, 'DOUBLE', VOID, PrimitiveKind);
  initMetadataForObject(PrimitiveKind$STRING, 'STRING', VOID, PrimitiveKind);
  initMetadataForObject(SerialKind$ENUM, 'ENUM', VOID, SerialKind);
  initMetadataForObject(SerialKind$CONTEXTUAL, 'CONTEXTUAL', VOID, SerialKind);
  initMetadataForClass(StructureKind, 'StructureKind', VOID, SerialKind);
  initMetadataForObject(StructureKind$CLASS, 'CLASS', VOID, StructureKind);
  initMetadataForObject(StructureKind$LIST, 'LIST', VOID, StructureKind);
  initMetadataForObject(StructureKind$MAP, 'MAP', VOID, StructureKind);
  initMetadataForObject(StructureKind$OBJECT, 'OBJECT', VOID, StructureKind);
  function decodeSerializableValue(deserializer) {
    return deserializer.fo(this);
  }
  initMetadataForInterface(Decoder, 'Decoder');
  function decodeSequentially() {
    return false;
  }
  function decodeCollectionSize(descriptor) {
    return -1;
  }
  function decodeSerializableElement$default(descriptor, index, deserializer, previousValue, $super) {
    previousValue = previousValue === VOID ? null : previousValue;
    return $super === VOID ? this.rr(descriptor, index, deserializer, previousValue) : $super.rr.call(this, descriptor, index, deserializer, previousValue);
  }
  initMetadataForInterface(CompositeDecoder, 'CompositeDecoder');
  initMetadataForClass(AbstractDecoder, 'AbstractDecoder', VOID, VOID, [Decoder, CompositeDecoder]);
  function encodeNotNullMark() {
  }
  function beginCollection(descriptor, collectionSize) {
    return this.fr(descriptor);
  }
  function encodeSerializableValue(serializer, value) {
    serializer.eo(this, value);
  }
  function encodeNullableSerializableValue(serializer, value) {
    var isNullabilitySupported = serializer.do().ep();
    if (isNullabilitySupported) {
      return this.xs(isInterface(serializer, SerializationStrategy) ? serializer : THROW_CCE(), value);
    }
    if (value == null) {
      this.as();
    } else {
      this.at();
      this.xs(serializer, value);
    }
  }
  initMetadataForInterface(Encoder, 'Encoder');
  function shouldEncodeElementDefault(descriptor, index) {
    return true;
  }
  initMetadataForInterface(CompositeEncoder, 'CompositeEncoder');
  initMetadataForClass(AbstractEncoder, 'AbstractEncoder', VOID, VOID, [Encoder, CompositeEncoder]);
  initMetadataForObject(NothingSerializer_0, 'NothingSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(DurationSerializer, 'DurationSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(InstantSerializer, 'InstantSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(UuidSerializer, 'UuidSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(ListLikeDescriptor, 'ListLikeDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForClass(ArrayClassDesc, 'ArrayClassDesc', VOID, ListLikeDescriptor);
  initMetadataForClass(ArrayListClassDesc, 'ArrayListClassDesc', VOID, ListLikeDescriptor);
  initMetadataForClass(HashSetClassDesc, 'HashSetClassDesc', VOID, ListLikeDescriptor);
  initMetadataForClass(LinkedHashSetClassDesc, 'LinkedHashSetClassDesc', VOID, ListLikeDescriptor);
  initMetadataForClass(MapLikeDescriptor, 'MapLikeDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForClass(HashMapClassDesc, 'HashMapClassDesc', VOID, MapLikeDescriptor);
  initMetadataForClass(LinkedHashMapClassDesc, 'LinkedHashMapClassDesc', VOID, MapLikeDescriptor);
  initMetadataForClass(PrimitiveArrayDescriptor, 'PrimitiveArrayDescriptor', VOID, ListLikeDescriptor);
  initMetadataForClass(AbstractCollectionSerializer, 'AbstractCollectionSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(CollectionLikeSerializer, 'CollectionLikeSerializer', VOID, AbstractCollectionSerializer);
  initMetadataForClass(ReferenceArraySerializer, 'ReferenceArraySerializer', VOID, CollectionLikeSerializer);
  initMetadataForClass(CollectionSerializer, 'CollectionSerializer', VOID, CollectionLikeSerializer);
  initMetadataForClass(ArrayListSerializer, 'ArrayListSerializer', VOID, CollectionSerializer);
  initMetadataForClass(HashSetSerializer, 'HashSetSerializer', VOID, CollectionSerializer);
  initMetadataForClass(LinkedHashSetSerializer, 'LinkedHashSetSerializer', VOID, CollectionSerializer);
  initMetadataForClass(MapLikeSerializer, 'MapLikeSerializer', VOID, AbstractCollectionSerializer);
  initMetadataForClass(HashMapSerializer, 'HashMapSerializer', VOID, MapLikeSerializer);
  initMetadataForClass(LinkedHashMapSerializer, 'LinkedHashMapSerializer', VOID, MapLikeSerializer);
  initMetadataForClass(PrimitiveArraySerializer, 'PrimitiveArraySerializer', VOID, CollectionLikeSerializer);
  initMetadataForClass(PrimitiveArrayBuilder, 'PrimitiveArrayBuilder');
  initMetadataForCompanion(ElementMarker$Companion);
  initMetadataForClass(ElementMarker, 'ElementMarker');
  initMetadataForClass(EnumSerializer, 'EnumSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(PluginGeneratedSerialDescriptor, 'PluginGeneratedSerialDescriptor', VOID, VOID, [SerialDescriptor, CachedNames]);
  initMetadataForClass(EnumDescriptor, 'EnumDescriptor', VOID, PluginGeneratedSerialDescriptor);
  initMetadataForClass(InlineClassDescriptor, 'InlineClassDescriptor', VOID, PluginGeneratedSerialDescriptor);
  function typeParametersSerializers() {
    return get_EMPTY_SERIALIZER_ARRAY();
  }
  initMetadataForInterface(GeneratedSerializer, 'GeneratedSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(InlinePrimitiveDescriptor$1, VOID, VOID, VOID, [GeneratedSerializer]);
  initMetadataForObject(NoOpEncoder, 'NoOpEncoder', VOID, AbstractEncoder);
  initMetadataForObject(NothingSerialDescriptor, 'NothingSerialDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForClass(NullableSerializer, 'NullableSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(SerialDescriptorForNullable, 'SerialDescriptorForNullable', VOID, VOID, [SerialDescriptor, CachedNames]);
  initMetadataForClass(ObjectSerializer, 'ObjectSerializer', VOID, VOID, [KSerializer]);
  initMetadataForInterface(SerializerFactory, 'SerializerFactory');
  initMetadataForObject(CharArraySerializer_0, 'CharArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(DoubleArraySerializer_0, 'DoubleArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(FloatArraySerializer_0, 'FloatArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(LongArraySerializer_0, 'LongArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(ULongArraySerializer_0, 'ULongArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(IntArraySerializer_0, 'IntArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(UIntArraySerializer_0, 'UIntArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(ShortArraySerializer_0, 'ShortArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(UShortArraySerializer_0, 'UShortArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(ByteArraySerializer_0, 'ByteArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(UByteArraySerializer_0, 'UByteArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(BooleanArraySerializer_0, 'BooleanArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForClass(CharArrayBuilder, 'CharArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(DoubleArrayBuilder, 'DoubleArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(FloatArrayBuilder, 'FloatArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(LongArrayBuilder, 'LongArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(ULongArrayBuilder, 'ULongArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(IntArrayBuilder, 'IntArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(UIntArrayBuilder, 'UIntArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(ShortArrayBuilder, 'ShortArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(UShortArrayBuilder, 'UShortArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(ByteArrayBuilder, 'ByteArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(UByteArrayBuilder, 'UByteArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(BooleanArrayBuilder, 'BooleanArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForObject(IntSerializer, 'IntSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(StringSerializer, 'StringSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(LongSerializer, 'LongSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(BooleanSerializer, 'BooleanSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(DoubleSerializer, 'DoubleSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(PrimitiveSerialDescriptor_0, 'PrimitiveSerialDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForObject(ByteSerializer, 'ByteSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(ShortSerializer, 'ShortSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(CharSerializer, 'CharSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(FloatSerializer, 'FloatSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(UnitSerializer, 'UnitSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(TaggedDecoder, 'TaggedDecoder', VOID, VOID, [Decoder, CompositeDecoder]);
  initMetadataForClass(NamedValueDecoder, 'NamedValueDecoder', VOID, TaggedDecoder);
  initMetadataForClass(TaggedEncoder, 'TaggedEncoder', VOID, VOID, [Encoder, CompositeEncoder]);
  initMetadataForClass(NamedValueEncoder, 'NamedValueEncoder', VOID, TaggedEncoder);
  initMetadataForClass(MapEntrySerializer$MapEntry, 'MapEntry', VOID, VOID, [Map$Entry]);
  initMetadataForClass(KeyValueSerializer, 'KeyValueSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(MapEntrySerializer_0, 'MapEntrySerializer', VOID, KeyValueSerializer);
  initMetadataForClass(PairSerializer_0, 'PairSerializer', VOID, KeyValueSerializer);
  initMetadataForClass(TripleSerializer_0, 'TripleSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(ULongSerializer, 'ULongSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(UIntSerializer, 'UIntSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(UByteSerializer, 'UByteSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(UShortSerializer, 'UShortSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(SerializersModule, 'SerializersModule');
  initMetadataForClass(SerialModuleImpl, 'SerialModuleImpl', VOID, SerializersModule);
  initMetadataForClass(ContextualProvider, 'ContextualProvider');
  initMetadataForClass(ContextualProvider$Argless, 'Argless', VOID, ContextualProvider);
  initMetadataForClass(ContextualProvider$WithTypeArguments, 'WithTypeArguments', VOID, ContextualProvider);
  function contextual(kClass, serializer) {
    return this.e18(kClass, SerializersModuleCollector$SerializersModuleCollector$contextual$lambda(serializer));
  }
  initMetadataForInterface(SerializersModuleCollector, 'SerializersModuleCollector');
  initMetadataForClass(SerializersModuleBuilder, 'SerializersModuleBuilder', VOID, VOID, [SerializersModuleCollector]);
  initMetadataForClass(SerializerAlreadyRegisteredException, 'SerializerAlreadyRegisteredException', VOID, IllegalArgumentException);
  initMetadataForClass(SerializableWith, 'SerializableWith', VOID, VOID, VOID, VOID, 0);
  initMetadataForClass(createCache$1);
  initMetadataForClass(createParametrizedCache$1);
  //endregion
  function KSerializer() {
  }
  function SerializationStrategy() {
  }
  function DeserializationStrategy() {
  }
  function findPolymorphicSerializer(_this__u8e3s4, decoder, klassName) {
    var tmp0_elvis_lhs = _this__u8e3s4.go(decoder, klassName);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throwSubtypeNotRegistered(klassName, _this__u8e3s4.ho());
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function findPolymorphicSerializer_0(_this__u8e3s4, encoder, value) {
    var tmp0_elvis_lhs = _this__u8e3s4.io(encoder, value);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throwSubtypeNotRegistered_0(getKClassFromExpression(value), _this__u8e3s4.ho());
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function PolymorphicSerializer$PolymorphicSerializer$descriptor$delegate$lambda$lambda(this$0) {
    return function ($this$buildSerialDescriptor) {
      $this$buildSerialDescriptor.ro('type', serializer_0(StringCompanionObject$instance).do());
      $this$buildSerialDescriptor.ro('value', buildSerialDescriptor('kotlinx.serialization.Polymorphic<' + this$0.so_1.o() + '>', SerialKind$CONTEXTUAL$getInstance(), []));
      $this$buildSerialDescriptor.lo_1 = this$0.to_1;
      return Unit$instance;
    };
  }
  function PolymorphicSerializer$PolymorphicSerializer$descriptor$delegate$lambda(this$0) {
    return function () {
      var tmp = PolymorphicKind$OPEN$getInstance();
      return withContext(buildSerialDescriptor('kotlinx.serialization.Polymorphic', tmp, [], PolymorphicSerializer$PolymorphicSerializer$descriptor$delegate$lambda$lambda(this$0)), this$0.so_1);
    };
  }
  function PolymorphicSerializer$PolymorphicSerializer$_get_descriptor_$ref_nv3tcz() {
    return constructCallableReference(function (p0) {
      return p0.do();
    }, 1, 0, 0);
  }
  function PolymorphicSerializer(baseClass) {
    AbstractPolymorphicSerializer.call(this);
    this.so_1 = baseClass;
    this.to_1 = emptyList();
    var tmp = LazyThreadSafetyMode$PUBLICATION$getInstance();
    this.uo_1 = lazy(tmp, PolymorphicSerializer$PolymorphicSerializer$descriptor$delegate$lambda(this));
  }
  protoOf(PolymorphicSerializer).ho = function () {
    return this.so_1;
  };
  protoOf(PolymorphicSerializer).do = function () {
    var tmp0 = this.uo_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('descriptor', 1, tmp, PolymorphicSerializer$PolymorphicSerializer$_get_descriptor_$ref_nv3tcz(), null);
    return tmp0.n1();
  };
  protoOf(PolymorphicSerializer).toString = function () {
    return 'kotlinx.serialization.PolymorphicSerializer(baseClass: ' + toString(this.so_1) + ')';
  };
  function UnknownFieldException$UnknownFieldException_init_$Init$(index, $this) {
    UnknownFieldException.call($this, 'An unknown field for index ' + index);
    return $this;
  }
  function UnknownFieldException$UnknownFieldException_init_$Create$(index) {
    var tmp = UnknownFieldException$UnknownFieldException_init_$Init$(index, objectCreate(protoOf(UnknownFieldException)));
    captureStack(tmp, UnknownFieldException$UnknownFieldException_init_$Create$);
    return tmp;
  }
  function UnknownFieldException(message) {
    SerializationException$SerializationException_init_$Init$_0(message, this);
    captureStack(this, UnknownFieldException);
  }
  function SerializationException$SerializationException_init_$Init$($this) {
    IllegalArgumentException$IllegalArgumentException_init_$Init$($this);
    SerializationException.call($this);
    return $this;
  }
  function SerializationException$SerializationException_init_$Create$() {
    var tmp = SerializationException$SerializationException_init_$Init$(objectCreate(protoOf(SerializationException)));
    captureStack(tmp, SerializationException$SerializationException_init_$Create$);
    return tmp;
  }
  function SerializationException$SerializationException_init_$Init$_0(message, $this) {
    IllegalArgumentException$IllegalArgumentException_init_$Init$_0(message, $this);
    SerializationException.call($this);
    return $this;
  }
  function SerializationException$SerializationException_init_$Create$_0(message) {
    var tmp = SerializationException$SerializationException_init_$Init$_0(message, objectCreate(protoOf(SerializationException)));
    captureStack(tmp, SerializationException$SerializationException_init_$Create$_0);
    return tmp;
  }
  function SerializationException$SerializationException_init_$Init$_1(message, cause, $this) {
    IllegalArgumentException$IllegalArgumentException_init_$Init$_1(message, cause, $this);
    SerializationException.call($this);
    return $this;
  }
  function SerializationException() {
    captureStack(this, SerializationException);
  }
  function MissingFieldException$MissingFieldException_init_$Init$(missingFields, serialName, $this) {
    var tmp0_message = missingFields.e1() === 1 ? "Field '" + missingFields.d1(0) + "' is required for type with serial name '" + serialName + "', but it was missing" : 'Fields ' + toString(missingFields) + " are required for type with serial name '" + serialName + "', but they were missing";
    MissingFieldException.call($this, tmp0_message, null, missingFields, serialName);
    return $this;
  }
  function MissingFieldException$MissingFieldException_init_$Create$(missingFields, serialName) {
    var tmp = MissingFieldException$MissingFieldException_init_$Init$(missingFields, serialName, objectCreate(protoOf(MissingFieldException)));
    captureStack(tmp, MissingFieldException$MissingFieldException_init_$Create$);
    return tmp;
  }
  function MissingFieldException(message, cause, missingFields, serialName) {
    SerializationException$SerializationException_init_$Init$_1(message, cause, this);
    captureStack(this, MissingFieldException);
    this.wo_1 = missingFields;
    this.xo_1 = serialName;
  }
  protoOf(MissingFieldException).yo = function (newMessage) {
    return new MissingFieldException(newMessage, this, this.wo_1, this.xo_1);
  };
  function serializer(_this__u8e3s4, type) {
    var tmp0_elvis_lhs = serializerByKTypeImpl(_this__u8e3s4, type, true);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      platformSpecificSerializerNotRegistered(kclass(type));
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function serializerByKTypeImpl(_this__u8e3s4, type, failOnMissingTypeArgSerializer) {
    var rootClass = kclass(type);
    var isNullable = type.l();
    // Inline function 'kotlin.collections.map' call
    var this_0 = type.k();
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList$ArrayList_init_$Create$(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.t();
    while (_iterator__ex2g4s.u()) {
      var item = _iterator__ex2g4s.v();
      var tmp$ret$2 = typeOrThrow(item);
      destination.c1(tmp$ret$2);
    }
    var typeArguments = destination;
    var tmp;
    if (typeArguments.r()) {
      var tmp_0;
      if (isInterface_0(rootClass) && !(_this__u8e3s4.ap(rootClass) == null)) {
        tmp_0 = null;
      } else {
        tmp_0 = findCachedSerializer(rootClass, isNullable);
      }
      tmp = tmp_0;
    } else {
      var tmp_1;
      if (_this__u8e3s4.zo()) {
        tmp_1 = null;
      } else {
        // Inline function 'kotlin.Result.getOrNull' call
        var this_1 = findParametrizedCachedSerializer(rootClass, typeArguments, isNullable);
        tmp_1 = Result$__get_isFailure__impl__57ml9p(this_1) ? null : Result$__get_value__impl__988e58(this_1);
      }
      tmp = tmp_1;
    }
    var cachedSerializer = tmp;
    if (!(cachedSerializer == null))
      return cachedSerializer;
    var tmp_2;
    if (typeArguments.r()) {
      var tmp0_elvis_lhs = serializerOrNull(rootClass);
      var tmp1_elvis_lhs = tmp0_elvis_lhs == null ? _this__u8e3s4.ap(rootClass) : tmp0_elvis_lhs;
      var tmp_3;
      if (tmp1_elvis_lhs == null) {
        // Inline function 'kotlinx.serialization.polymorphicIfInterface' call
        tmp_3 = isInterface_0(rootClass) ? new PolymorphicSerializer(rootClass) : null;
      } else {
        tmp_3 = tmp1_elvis_lhs;
      }
      tmp_2 = tmp_3;
    } else {
      var tmp2_elvis_lhs = serializersForParameters(_this__u8e3s4, typeArguments, failOnMissingTypeArgSerializer);
      var tmp_4;
      if (tmp2_elvis_lhs == null) {
        return null;
      } else {
        tmp_4 = tmp2_elvis_lhs;
      }
      var serializers = tmp_4;
      var tmp3_elvis_lhs = parametrizedSerializerOrNull(rootClass, serializers, serializerByKTypeImpl$lambda(typeArguments));
      var tmp4_elvis_lhs = tmp3_elvis_lhs == null ? _this__u8e3s4.bp(rootClass, serializers) : tmp3_elvis_lhs;
      var tmp_5;
      if (tmp4_elvis_lhs == null) {
        // Inline function 'kotlinx.serialization.polymorphicIfInterface' call
        tmp_5 = isInterface_0(rootClass) ? new PolymorphicSerializer(rootClass) : null;
      } else {
        tmp_5 = tmp4_elvis_lhs;
      }
      tmp_2 = tmp_5;
    }
    var contextualSerializer = tmp_2;
    var tmp_6;
    if (contextualSerializer == null) {
      tmp_6 = null;
    } else {
      // Inline function 'kotlinx.serialization.internal.cast' call
      tmp_6 = isInterface(contextualSerializer, KSerializer) ? contextualSerializer : THROW_CCE();
    }
    var tmp6_safe_receiver = tmp_6;
    return tmp6_safe_receiver == null ? null : nullable(tmp6_safe_receiver, isNullable);
  }
  function serializerOrNull(_this__u8e3s4) {
    var tmp0_elvis_lhs = compiledSerializerImpl(_this__u8e3s4);
    return tmp0_elvis_lhs == null ? builtinSerializerOrNull(_this__u8e3s4) : tmp0_elvis_lhs;
  }
  function serializersForParameters(_this__u8e3s4, typeArguments, failOnMissingTypeArgSerializer) {
    var tmp;
    if (failOnMissingTypeArgSerializer) {
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList$ArrayList_init_$Create$(collectionSizeOrDefault(typeArguments, 10));
      var _iterator__ex2g4s = typeArguments.t();
      while (_iterator__ex2g4s.u()) {
        var item = _iterator__ex2g4s.v();
        var tmp$ret$2 = serializer(_this__u8e3s4, item);
        destination.c1(tmp$ret$2);
      }
      tmp = destination;
    } else {
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination_0 = ArrayList$ArrayList_init_$Create$(collectionSizeOrDefault(typeArguments, 10));
      var _iterator__ex2g4s_0 = typeArguments.t();
      while (_iterator__ex2g4s_0.u()) {
        var item_0 = _iterator__ex2g4s_0.v();
        var tmp0_elvis_lhs = serializerOrNull_0(_this__u8e3s4, item_0);
        var tmp_0;
        if (tmp0_elvis_lhs == null) {
          return null;
        } else {
          tmp_0 = tmp0_elvis_lhs;
        }
        var tmp$ret$5 = tmp_0;
        destination_0.c1(tmp$ret$5);
      }
      tmp = destination_0;
    }
    var serializers = tmp;
    return serializers;
  }
  function parametrizedSerializerOrNull(_this__u8e3s4, serializers, elementClassifierIfArray) {
    var tmp0_elvis_lhs = builtinParametrizedSerializer(_this__u8e3s4, serializers, elementClassifierIfArray);
    return tmp0_elvis_lhs == null ? compiledParametrizedSerializer(_this__u8e3s4, serializers) : tmp0_elvis_lhs;
  }
  function nullable(_this__u8e3s4, shouldBeNullable) {
    if (shouldBeNullable)
      return get_nullable(_this__u8e3s4);
    return isInterface(_this__u8e3s4, KSerializer) ? _this__u8e3s4 : THROW_CCE();
  }
  function serializerOrNull_0(_this__u8e3s4, type) {
    return serializerByKTypeImpl(_this__u8e3s4, type, false);
  }
  function builtinParametrizedSerializer(_this__u8e3s4, serializers, elementClassifierIfArray) {
    var tmp;
    if (_this__u8e3s4.equals(getKClass(Collection)) || _this__u8e3s4.equals(getKClass(KtList)) || (_this__u8e3s4.equals(getKClass(KtMutableList)) || _this__u8e3s4.equals(getKClass(ArrayList)))) {
      tmp = new ArrayListSerializer(serializers.d1(0));
    } else if (_this__u8e3s4.equals(getKClass(HashSet))) {
      tmp = new HashSetSerializer(serializers.d1(0));
    } else if (_this__u8e3s4.equals(getKClass(KtSet)) || (_this__u8e3s4.equals(getKClass(KtMutableSet)) || _this__u8e3s4.equals(getKClass(LinkedHashSet)))) {
      tmp = new LinkedHashSetSerializer(serializers.d1(0));
    } else if (_this__u8e3s4.equals(getKClass(HashMap))) {
      tmp = new HashMapSerializer(serializers.d1(0), serializers.d1(1));
    } else if (_this__u8e3s4.equals(getKClass(KtMap)) || (_this__u8e3s4.equals(getKClass(KtMutableMap)) || _this__u8e3s4.equals(getKClass(LinkedHashMap)))) {
      tmp = new LinkedHashMapSerializer(serializers.d1(0), serializers.d1(1));
    } else if (_this__u8e3s4.equals(getKClass(Map$Entry))) {
      tmp = MapEntrySerializer(serializers.d1(0), serializers.d1(1));
    } else if (_this__u8e3s4.equals(getKClass(Pair))) {
      tmp = PairSerializer(serializers.d1(0), serializers.d1(1));
    } else if (_this__u8e3s4.equals(getKClass(Triple))) {
      tmp = TripleSerializer(serializers.d1(0), serializers.d1(1), serializers.d1(2));
    } else {
      var tmp_0;
      if (isReferenceArray(_this__u8e3s4)) {
        var tmp_1 = ensureNotNull(elementClassifierIfArray());
        tmp_0 = ArraySerializer(isInterface(tmp_1, KClass) ? tmp_1 : THROW_CCE(), serializers.d1(0));
      } else {
        tmp_0 = null;
      }
      tmp = tmp_0;
    }
    return tmp;
  }
  function compiledParametrizedSerializer(_this__u8e3s4, serializers) {
    // Inline function 'kotlin.collections.toTypedArray' call
    var tmp$ret$0 = copyToArray(serializers);
    return constructSerializerForGivenTypeArgs(_this__u8e3s4, tmp$ret$0.slice());
  }
  function serializerByKTypeImpl$lambda($typeArguments) {
    return function () {
      return $typeArguments.d1(0).j();
    };
  }
  function get_SERIALIZERS_CACHE() {
    _init_properties_SerializersCache_kt__hgwi2p();
    return SERIALIZERS_CACHE;
  }
  var SERIALIZERS_CACHE;
  function get_SERIALIZERS_CACHE_NULLABLE() {
    _init_properties_SerializersCache_kt__hgwi2p();
    return SERIALIZERS_CACHE_NULLABLE;
  }
  var SERIALIZERS_CACHE_NULLABLE;
  function get_PARAMETRIZED_SERIALIZERS_CACHE() {
    _init_properties_SerializersCache_kt__hgwi2p();
    return PARAMETRIZED_SERIALIZERS_CACHE;
  }
  var PARAMETRIZED_SERIALIZERS_CACHE;
  function get_PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE() {
    _init_properties_SerializersCache_kt__hgwi2p();
    return PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE;
  }
  var PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE;
  function findCachedSerializer(clazz, isNullable) {
    _init_properties_SerializersCache_kt__hgwi2p();
    var tmp;
    if (!isNullable) {
      var tmp0_safe_receiver = get_SERIALIZERS_CACHE().cp(clazz);
      var tmp_0;
      if (tmp0_safe_receiver == null) {
        tmp_0 = null;
      } else {
        // Inline function 'kotlinx.serialization.internal.cast' call
        tmp_0 = isInterface(tmp0_safe_receiver, KSerializer) ? tmp0_safe_receiver : THROW_CCE();
      }
      tmp = tmp_0;
    } else {
      tmp = get_SERIALIZERS_CACHE_NULLABLE().cp(clazz);
    }
    return tmp;
  }
  function findParametrizedCachedSerializer(clazz, types, isNullable) {
    _init_properties_SerializersCache_kt__hgwi2p();
    var tmp;
    if (!isNullable) {
      var tmp_0 = get_PARAMETRIZED_SERIALIZERS_CACHE().dp(clazz, types);
      tmp = new Result(tmp_0) instanceof Result ? tmp_0 : THROW_CCE();
    } else {
      tmp = get_PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE().dp(clazz, types);
    }
    return tmp;
  }
  function SERIALIZERS_CACHE$lambda(it) {
    _init_properties_SerializersCache_kt__hgwi2p();
    var tmp0_elvis_lhs = serializerOrNull(it);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlinx.serialization.polymorphicIfInterface' call
      tmp = isInterface_0(it) ? new PolymorphicSerializer(it) : null;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function SERIALIZERS_CACHE_NULLABLE$lambda(it) {
    _init_properties_SerializersCache_kt__hgwi2p();
    var tmp0_elvis_lhs = serializerOrNull(it);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlinx.serialization.polymorphicIfInterface' call
      tmp = isInterface_0(it) ? new PolymorphicSerializer(it) : null;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var tmp1_safe_receiver = tmp;
    var tmp2_safe_receiver = tmp1_safe_receiver == null ? null : get_nullable(tmp1_safe_receiver);
    var tmp_0;
    if (tmp2_safe_receiver == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlinx.serialization.internal.cast' call
      tmp_0 = isInterface(tmp2_safe_receiver, KSerializer) ? tmp2_safe_receiver : THROW_CCE();
    }
    return tmp_0;
  }
  function PARAMETRIZED_SERIALIZERS_CACHE$lambda(clazz, types) {
    _init_properties_SerializersCache_kt__hgwi2p();
    var serializers = ensureNotNull(serializersForParameters(EmptySerializersModule_0(), types, true));
    return parametrizedSerializerOrNull(clazz, serializers, PARAMETRIZED_SERIALIZERS_CACHE$lambda$lambda(types));
  }
  function PARAMETRIZED_SERIALIZERS_CACHE$lambda$lambda($types) {
    return function () {
      return $types.d1(0).j();
    };
  }
  function PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE$lambda(clazz, types) {
    _init_properties_SerializersCache_kt__hgwi2p();
    var serializers = ensureNotNull(serializersForParameters(EmptySerializersModule_0(), types, true));
    var tmp0_safe_receiver = parametrizedSerializerOrNull(clazz, serializers, PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE$lambda$lambda(types));
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : get_nullable(tmp0_safe_receiver);
    var tmp;
    if (tmp1_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlinx.serialization.internal.cast' call
      tmp = isInterface(tmp1_safe_receiver, KSerializer) ? tmp1_safe_receiver : THROW_CCE();
    }
    return tmp;
  }
  function PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE$lambda$lambda($types) {
    return function () {
      return $types.d1(0).j();
    };
  }
  var properties_initialized_SerializersCache_kt_q8kf25;
  function _init_properties_SerializersCache_kt__hgwi2p() {
    var state = properties_initialized_SerializersCache_kt_q8kf25;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_SerializersCache_kt_q8kf25 = 0;
    try {
      SERIALIZERS_CACHE = createCache(SERIALIZERS_CACHE$lambda);
      SERIALIZERS_CACHE_NULLABLE = createCache(SERIALIZERS_CACHE_NULLABLE$lambda);
      PARAMETRIZED_SERIALIZERS_CACHE = createParametrizedCache(PARAMETRIZED_SERIALIZERS_CACHE$lambda);
      PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE = createParametrizedCache(PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE$lambda);
    } catch ($p) {
      var reason = $p;
      properties_initialized_SerializersCache_kt_q8kf25 = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_nullable(_this__u8e3s4) {
    var tmp;
    if (_this__u8e3s4.do().ep()) {
      tmp = isInterface(_this__u8e3s4, KSerializer) ? _this__u8e3s4 : THROW_CCE();
    } else {
      tmp = new NullableSerializer(_this__u8e3s4);
    }
    return tmp;
  }
  function serializer_0(_this__u8e3s4) {
    return StringSerializer$getInstance();
  }
  function MapSerializer(keySerializer, valueSerializer) {
    return new LinkedHashMapSerializer(keySerializer, valueSerializer);
  }
  function ListSerializer(elementSerializer) {
    return new ArrayListSerializer(elementSerializer);
  }
  function serializer_1(_this__u8e3s4) {
    return ULongSerializer$getInstance();
  }
  function serializer_2(_this__u8e3s4) {
    return UIntSerializer$getInstance();
  }
  function serializer_3(_this__u8e3s4) {
    return UByteSerializer$getInstance();
  }
  function serializer_4(_this__u8e3s4) {
    return UShortSerializer$getInstance();
  }
  function MapEntrySerializer(keySerializer, valueSerializer) {
    return new MapEntrySerializer_0(keySerializer, valueSerializer);
  }
  function PairSerializer(keySerializer, valueSerializer) {
    return new PairSerializer_0(keySerializer, valueSerializer);
  }
  function TripleSerializer(aSerializer, bSerializer, cSerializer) {
    return new TripleSerializer_0(aSerializer, bSerializer, cSerializer);
  }
  function ArraySerializer(kClass, elementSerializer) {
    return new ReferenceArraySerializer(kClass, elementSerializer);
  }
  function serializer_5(_this__u8e3s4) {
    return LongSerializer$getInstance();
  }
  function serializer_6(_this__u8e3s4) {
    return IntSerializer$getInstance();
  }
  function serializer_7(_this__u8e3s4) {
    return ByteSerializer$getInstance();
  }
  function serializer_8(_this__u8e3s4) {
    return ShortSerializer$getInstance();
  }
  function serializer_9(_this__u8e3s4) {
    return CharSerializer$getInstance();
  }
  function CharArraySerializer() {
    return CharArraySerializer$getInstance();
  }
  function serializer_10(_this__u8e3s4) {
    return DoubleSerializer$getInstance();
  }
  function DoubleArraySerializer() {
    return DoubleArraySerializer$getInstance();
  }
  function serializer_11(_this__u8e3s4) {
    return FloatSerializer$getInstance();
  }
  function FloatArraySerializer() {
    return FloatArraySerializer$getInstance();
  }
  function LongArraySerializer() {
    return LongArraySerializer$getInstance();
  }
  function ULongArraySerializer() {
    return ULongArraySerializer$getInstance();
  }
  function IntArraySerializer() {
    return IntArraySerializer$getInstance();
  }
  function UIntArraySerializer() {
    return UIntArraySerializer$getInstance();
  }
  function ShortArraySerializer() {
    return ShortArraySerializer$getInstance();
  }
  function UShortArraySerializer() {
    return UShortArraySerializer$getInstance();
  }
  function ByteArraySerializer() {
    return ByteArraySerializer$getInstance();
  }
  function UByteArraySerializer() {
    return UByteArraySerializer$getInstance();
  }
  function serializer_12(_this__u8e3s4) {
    return BooleanSerializer$getInstance();
  }
  function BooleanArraySerializer() {
    return BooleanArraySerializer$getInstance();
  }
  function serializer_13(_this__u8e3s4) {
    return UnitSerializer$getInstance();
  }
  function NothingSerializer() {
    return NothingSerializer$getInstance();
  }
  function serializer_14(_this__u8e3s4) {
    return DurationSerializer$getInstance();
  }
  function serializer_15(_this__u8e3s4) {
    return InstantSerializer$getInstance();
  }
  function serializer_16(_this__u8e3s4) {
    return UuidSerializer$getInstance();
  }
  function getContextualDescriptor(_this__u8e3s4, descriptor) {
    var tmp0_safe_receiver = get_capturedKClass(descriptor);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      var tmp0_safe_receiver_0 = _this__u8e3s4.ap(tmp0_safe_receiver);
      tmp = tmp0_safe_receiver_0 == null ? null : tmp0_safe_receiver_0.do();
    }
    return tmp;
  }
  function get_capturedKClass(_this__u8e3s4) {
    var tmp;
    if (_this__u8e3s4 instanceof ContextDescriptor) {
      tmp = _this__u8e3s4.jp_1;
    } else {
      if (_this__u8e3s4 instanceof SerialDescriptorForNullable) {
        tmp = get_capturedKClass(_this__u8e3s4.fp_1);
      } else {
        tmp = null;
      }
    }
    return tmp;
  }
  function ContextDescriptor(original, kClass) {
    this.ip_1 = original;
    this.jp_1 = kClass;
    this.kp_1 = this.ip_1.lp() + '<' + this.jp_1.o() + '>';
  }
  protoOf(ContextDescriptor).lp = function () {
    return this.kp_1;
  };
  protoOf(ContextDescriptor).equals = function (other) {
    var tmp0_elvis_lhs = other instanceof ContextDescriptor ? other : null;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var another = tmp;
    return equals(this.ip_1, another.ip_1) && another.jp_1.equals(this.jp_1);
  };
  protoOf(ContextDescriptor).hashCode = function () {
    var result = this.jp_1.hashCode();
    result = imul(31, result) + getStringHashCode(this.kp_1) | 0;
    return result;
  };
  protoOf(ContextDescriptor).toString = function () {
    return 'ContextDescriptor(kClass: ' + toString(this.jp_1) + ', original: ' + toString(this.ip_1) + ')';
  };
  protoOf(ContextDescriptor).mp = function () {
    return this.ip_1.mp();
  };
  protoOf(ContextDescriptor).ep = function () {
    return this.ip_1.ep();
  };
  protoOf(ContextDescriptor).np = function () {
    return this.ip_1.np();
  };
  protoOf(ContextDescriptor).op = function () {
    return this.ip_1.op();
  };
  protoOf(ContextDescriptor).pp = function () {
    return this.ip_1.pp();
  };
  protoOf(ContextDescriptor).qp = function (index) {
    return this.ip_1.qp(index);
  };
  protoOf(ContextDescriptor).rp = function (name) {
    return this.ip_1.rp(name);
  };
  protoOf(ContextDescriptor).sp = function (index) {
    return this.ip_1.sp(index);
  };
  protoOf(ContextDescriptor).tp = function (index) {
    return this.ip_1.tp(index);
  };
  protoOf(ContextDescriptor).up = function (index) {
    return this.ip_1.up(index);
  };
  function withContext(_this__u8e3s4, context) {
    return new ContextDescriptor(_this__u8e3s4, context);
  }
  function SerialDescriptor() {
  }
  function get_elementNames(_this__u8e3s4) {
    // Inline function 'kotlin.collections.Iterable' call
    return new elementNames$$inlined$Iterable$1(_this__u8e3s4);
  }
  function get_elementDescriptors(_this__u8e3s4) {
    // Inline function 'kotlin.collections.Iterable' call
    return new elementDescriptors$$inlined$Iterable$1(_this__u8e3s4);
  }
  function elementNames$1($this_elementNames) {
    this.wp_1 = $this_elementNames;
    this.vp_1 = $this_elementNames.op();
  }
  protoOf(elementNames$1).u = function () {
    return this.vp_1 > 0;
  };
  protoOf(elementNames$1).v = function () {
    var tmp = this.wp_1.op();
    var _unary__edvuaz = this.vp_1;
    this.vp_1 = _unary__edvuaz - 1 | 0;
    return this.wp_1.qp(tmp - _unary__edvuaz | 0);
  };
  function elementNames$$inlined$Iterable$1($this_elementNames) {
    this.xp_1 = $this_elementNames;
  }
  protoOf(elementNames$$inlined$Iterable$1).t = function () {
    return new elementNames$1(this.xp_1);
  };
  function elementDescriptors$1($this_elementDescriptors) {
    this.zp_1 = $this_elementDescriptors;
    this.yp_1 = $this_elementDescriptors.op();
  }
  protoOf(elementDescriptors$1).u = function () {
    return this.yp_1 > 0;
  };
  protoOf(elementDescriptors$1).v = function () {
    var tmp = this.zp_1.op();
    var _unary__edvuaz = this.yp_1;
    this.yp_1 = _unary__edvuaz - 1 | 0;
    return this.zp_1.tp(tmp - _unary__edvuaz | 0);
  };
  function elementDescriptors$$inlined$Iterable$1($this_elementDescriptors) {
    this.aq_1 = $this_elementDescriptors;
  }
  protoOf(elementDescriptors$$inlined$Iterable$1).t = function () {
    return new elementDescriptors$1(this.aq_1);
  };
  function buildClassSerialDescriptor(serialName, typeParameters, builderAction) {
    var tmp;
    if (builderAction === VOID) {
      tmp = buildClassSerialDescriptor$lambda;
    } else {
      tmp = builderAction;
    }
    builderAction = tmp;
    // Inline function 'kotlin.text.isNotBlank' call
    // Inline function 'kotlin.require' call
    if (!!isBlank(serialName)) {
      var message = 'Blank serial names are prohibited';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    var sdBuilder = new ClassSerialDescriptorBuilder(serialName);
    builderAction(sdBuilder);
    return new SerialDescriptorImpl(serialName, StructureKind$CLASS$getInstance(), sdBuilder.mo_1.e1(), toList(typeParameters), sdBuilder);
  }
  function buildSerialDescriptor(serialName, kind, typeParameters, builder) {
    var tmp;
    if (builder === VOID) {
      tmp = buildSerialDescriptor$lambda;
    } else {
      tmp = builder;
    }
    builder = tmp;
    // Inline function 'kotlin.text.isNotBlank' call
    // Inline function 'kotlin.require' call
    if (!!isBlank(serialName)) {
      var message = 'Blank serial names are prohibited';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.require' call
    if (!!equals(kind, StructureKind$CLASS$getInstance())) {
      var message_0 = "For StructureKind.CLASS please use 'buildClassSerialDescriptor' instead";
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_0));
    }
    var sdBuilder = new ClassSerialDescriptorBuilder(serialName);
    builder(sdBuilder);
    return new SerialDescriptorImpl(serialName, kind, sdBuilder.mo_1.e1(), toList(typeParameters), sdBuilder);
  }
  function ClassSerialDescriptorBuilder(serialName) {
    this.jo_1 = serialName;
    this.ko_1 = false;
    this.lo_1 = emptyList();
    this.mo_1 = ArrayList$ArrayList_init_$Create$_0();
    this.no_1 = HashSet$HashSet_init_$Create$();
    this.oo_1 = ArrayList$ArrayList_init_$Create$_0();
    this.po_1 = ArrayList$ArrayList_init_$Create$_0();
    this.qo_1 = ArrayList$ArrayList_init_$Create$_0();
  }
  protoOf(ClassSerialDescriptorBuilder).bq = function (elementName, descriptor, annotations, isOptional) {
    // Inline function 'kotlin.require' call
    if (!this.no_1.c1(elementName)) {
      var message = "Element with name '" + elementName + "' is already registered in " + this.jo_1;
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.collections.plusAssign' call
    this.mo_1.c1(elementName);
    // Inline function 'kotlin.collections.plusAssign' call
    this.oo_1.c1(descriptor);
    // Inline function 'kotlin.collections.plusAssign' call
    this.po_1.c1(annotations);
    // Inline function 'kotlin.collections.plusAssign' call
    this.qo_1.c1(isOptional);
  };
  protoOf(ClassSerialDescriptorBuilder).ro = function (elementName, descriptor, annotations, isOptional, $super) {
    annotations = annotations === VOID ? emptyList() : annotations;
    isOptional = isOptional === VOID ? false : isOptional;
    var tmp;
    if ($super === VOID) {
      this.bq(elementName, descriptor, annotations, isOptional);
      tmp = Unit$instance;
    } else {
      tmp = $super.bq.call(this, elementName, descriptor, annotations, isOptional);
    }
    return tmp;
  };
  function PrimitiveSerialDescriptor(serialName, kind) {
    // Inline function 'kotlin.text.isNotBlank' call
    // Inline function 'kotlin.require' call
    if (!!isBlank(serialName)) {
      var message = 'Blank serial names are prohibited';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    return PrimitiveDescriptorSafe(serialName, kind);
  }
  function SerialDescriptorImpl$_get__hashCode__18ueju($this) {
    var tmp0 = $this.nq_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('_hashCode', 1, tmp, SerialDescriptorImpl$SerialDescriptorImpl$_get__hashCode_$ref_ljpskm(), null);
    return tmp0.n1();
  }
  function SerialDescriptorImpl$SerialDescriptorImpl$_hashCode$delegate$lambda(this$0) {
    return function () {
      return hashCodeImpl(this$0, this$0.mq_1);
    };
  }
  function SerialDescriptorImpl$SerialDescriptorImpl$_get__hashCode_$ref_ljpskm() {
    return constructCallableReference(function (p0) {
      return SerialDescriptorImpl$_get__hashCode__18ueju(p0);
    }, 1, 0, 1);
  }
  function SerialDescriptorImpl(serialName, kind, elementsCount, typeParameters, builder) {
    this.cq_1 = serialName;
    this.dq_1 = kind;
    this.eq_1 = elementsCount;
    this.fq_1 = builder.lo_1;
    this.gq_1 = toHashSet(builder.mo_1);
    // Inline function 'kotlin.collections.toTypedArray' call
    var this_0 = builder.mo_1;
    this.hq_1 = copyToArray(this_0);
    this.iq_1 = compactArray(builder.oo_1);
    // Inline function 'kotlin.collections.toTypedArray' call
    var this_1 = builder.po_1;
    this.jq_1 = copyToArray(this_1);
    this.kq_1 = toBooleanArray(builder.qo_1);
    // Inline function 'kotlin.collections.map' call
    var this_2 = withIndex(this.hq_1);
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList$ArrayList_init_$Create$(collectionSizeOrDefault(this_2, 10));
    var _iterator__ex2g4s = this_2.t();
    while (_iterator__ex2g4s.u()) {
      var item = _iterator__ex2g4s.v();
      var tmp$ret$4 = to(item.te_1, item.se_1);
      destination.c1(tmp$ret$4);
    }
    this.lq_1 = toMap(destination);
    this.mq_1 = compactArray(typeParameters);
    this.nq_1 = lazy_0(SerialDescriptorImpl$SerialDescriptorImpl$_hashCode$delegate$lambda(this));
  }
  protoOf(SerialDescriptorImpl).lp = function () {
    return this.cq_1;
  };
  protoOf(SerialDescriptorImpl).mp = function () {
    return this.dq_1;
  };
  protoOf(SerialDescriptorImpl).op = function () {
    return this.eq_1;
  };
  protoOf(SerialDescriptorImpl).pp = function () {
    return this.fq_1;
  };
  protoOf(SerialDescriptorImpl).oq = function () {
    return this.gq_1;
  };
  protoOf(SerialDescriptorImpl).qp = function (index) {
    return getChecked(this.hq_1, index);
  };
  protoOf(SerialDescriptorImpl).rp = function (name) {
    var tmp0_elvis_lhs = this.lq_1.n2(name);
    return tmp0_elvis_lhs == null ? -3 : tmp0_elvis_lhs;
  };
  protoOf(SerialDescriptorImpl).sp = function (index) {
    return getChecked(this.jq_1, index);
  };
  protoOf(SerialDescriptorImpl).tp = function (index) {
    return getChecked(this.iq_1, index);
  };
  protoOf(SerialDescriptorImpl).up = function (index) {
    return getChecked_0(this.kq_1, index);
  };
  protoOf(SerialDescriptorImpl).equals = function (other) {
    var tmp$ret$0;
    $l$block_5: {
      // Inline function 'kotlinx.serialization.internal.equalsImpl' call
      if (this === other) {
        tmp$ret$0 = true;
        break $l$block_5;
      }
      if (!(other instanceof SerialDescriptorImpl)) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.lp() === other.lp())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!contentEquals(this.mq_1, other.mq_1)) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.op() === other.op())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      var inductionVariable = 0;
      var last = this.op();
      if (inductionVariable < last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (!(this.tp(index).lp() === other.tp(index).lp())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
          if (!equals(this.tp(index).mp(), other.tp(index).mp())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
        }
         while (inductionVariable < last);
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(SerialDescriptorImpl).hashCode = function () {
    return SerialDescriptorImpl$_get__hashCode__18ueju(this);
  };
  protoOf(SerialDescriptorImpl).toString = function () {
    return toStringImpl(this);
  };
  function buildClassSerialDescriptor$lambda(_this__u8e3s4) {
    return Unit$instance;
  }
  function buildSerialDescriptor$lambda(_this__u8e3s4) {
    return Unit$instance;
  }
  var PolymorphicKind$SEALED$instance;
  function PolymorphicKind$SEALED$getInstance() {
    if (PolymorphicKind$SEALED$instance == null)
      new PolymorphicKind$SEALED();
    return PolymorphicKind$SEALED$instance;
  }
  var PolymorphicKind$OPEN$instance;
  function PolymorphicKind$OPEN$getInstance() {
    if (PolymorphicKind$OPEN$instance == null)
      new PolymorphicKind$OPEN();
    return PolymorphicKind$OPEN$instance;
  }
  function PolymorphicKind$SEALED() {
    PolymorphicKind$SEALED$instance = this;
    PolymorphicKind.call(this);
  }
  function PolymorphicKind$OPEN() {
    PolymorphicKind$OPEN$instance = this;
    PolymorphicKind.call(this);
  }
  function PolymorphicKind() {
    SerialKind.call(this);
  }
  var PrimitiveKind$BOOLEAN$instance;
  function PrimitiveKind$BOOLEAN$getInstance() {
    if (PrimitiveKind$BOOLEAN$instance == null)
      new PrimitiveKind$BOOLEAN();
    return PrimitiveKind$BOOLEAN$instance;
  }
  var PrimitiveKind$BYTE$instance;
  function PrimitiveKind$BYTE$getInstance() {
    if (PrimitiveKind$BYTE$instance == null)
      new PrimitiveKind$BYTE();
    return PrimitiveKind$BYTE$instance;
  }
  var PrimitiveKind$CHAR$instance;
  function PrimitiveKind$CHAR$getInstance() {
    if (PrimitiveKind$CHAR$instance == null)
      new PrimitiveKind$CHAR();
    return PrimitiveKind$CHAR$instance;
  }
  var PrimitiveKind$SHORT$instance;
  function PrimitiveKind$SHORT$getInstance() {
    if (PrimitiveKind$SHORT$instance == null)
      new PrimitiveKind$SHORT();
    return PrimitiveKind$SHORT$instance;
  }
  var PrimitiveKind$INT$instance;
  function PrimitiveKind$INT$getInstance() {
    if (PrimitiveKind$INT$instance == null)
      new PrimitiveKind$INT();
    return PrimitiveKind$INT$instance;
  }
  var PrimitiveKind$LONG$instance;
  function PrimitiveKind$LONG$getInstance() {
    if (PrimitiveKind$LONG$instance == null)
      new PrimitiveKind$LONG();
    return PrimitiveKind$LONG$instance;
  }
  var PrimitiveKind$FLOAT$instance;
  function PrimitiveKind$FLOAT$getInstance() {
    if (PrimitiveKind$FLOAT$instance == null)
      new PrimitiveKind$FLOAT();
    return PrimitiveKind$FLOAT$instance;
  }
  var PrimitiveKind$DOUBLE$instance;
  function PrimitiveKind$DOUBLE$getInstance() {
    if (PrimitiveKind$DOUBLE$instance == null)
      new PrimitiveKind$DOUBLE();
    return PrimitiveKind$DOUBLE$instance;
  }
  var PrimitiveKind$STRING$instance;
  function PrimitiveKind$STRING$getInstance() {
    if (PrimitiveKind$STRING$instance == null)
      new PrimitiveKind$STRING();
    return PrimitiveKind$STRING$instance;
  }
  function PrimitiveKind$BOOLEAN() {
    PrimitiveKind$BOOLEAN$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind$BYTE() {
    PrimitiveKind$BYTE$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind$CHAR() {
    PrimitiveKind$CHAR$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind$SHORT() {
    PrimitiveKind$SHORT$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind$INT() {
    PrimitiveKind$INT$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind$LONG() {
    PrimitiveKind$LONG$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind$FLOAT() {
    PrimitiveKind$FLOAT$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind$DOUBLE() {
    PrimitiveKind$DOUBLE$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind$STRING() {
    PrimitiveKind$STRING$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind() {
    SerialKind.call(this);
  }
  var SerialKind$ENUM$instance;
  function SerialKind$ENUM$getInstance() {
    if (SerialKind$ENUM$instance == null)
      new SerialKind$ENUM();
    return SerialKind$ENUM$instance;
  }
  var SerialKind$CONTEXTUAL$instance;
  function SerialKind$CONTEXTUAL$getInstance() {
    if (SerialKind$CONTEXTUAL$instance == null)
      new SerialKind$CONTEXTUAL();
    return SerialKind$CONTEXTUAL$instance;
  }
  function SerialKind$ENUM() {
    SerialKind$ENUM$instance = this;
    SerialKind.call(this);
  }
  function SerialKind$CONTEXTUAL() {
    SerialKind$CONTEXTUAL$instance = this;
    SerialKind.call(this);
  }
  function SerialKind() {
  }
  protoOf(SerialKind).toString = function () {
    return ensureNotNull(getKClassFromExpression(this).o());
  };
  protoOf(SerialKind).hashCode = function () {
    return getStringHashCode(this.toString());
  };
  var StructureKind$CLASS$instance;
  function StructureKind$CLASS$getInstance() {
    if (StructureKind$CLASS$instance == null)
      new StructureKind$CLASS();
    return StructureKind$CLASS$instance;
  }
  var StructureKind$LIST$instance;
  function StructureKind$LIST$getInstance() {
    if (StructureKind$LIST$instance == null)
      new StructureKind$LIST();
    return StructureKind$LIST$instance;
  }
  var StructureKind$MAP$instance;
  function StructureKind$MAP$getInstance() {
    if (StructureKind$MAP$instance == null)
      new StructureKind$MAP();
    return StructureKind$MAP$instance;
  }
  var StructureKind$OBJECT$instance;
  function StructureKind$OBJECT$getInstance() {
    if (StructureKind$OBJECT$instance == null)
      new StructureKind$OBJECT();
    return StructureKind$OBJECT$instance;
  }
  function StructureKind$CLASS() {
    StructureKind$CLASS$instance = this;
    StructureKind.call(this);
  }
  function StructureKind$LIST() {
    StructureKind$LIST$instance = this;
    StructureKind.call(this);
  }
  function StructureKind$MAP() {
    StructureKind$MAP$instance = this;
    StructureKind.call(this);
  }
  function StructureKind$OBJECT() {
    StructureKind$OBJECT$instance = this;
    StructureKind.call(this);
  }
  function StructureKind() {
    SerialKind.call(this);
  }
  var AbstractDecoder$static_init_state;
  function AbstractDecoder$static_init() {
    var state = AbstractDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(AbstractDecoder);
    }
    AbstractDecoder$static_init_state = 0;
  }
  function AbstractDecoder() {
    AbstractDecoder$static_init();
  }
  protoOf(AbstractDecoder).pq = function () {
    throw SerializationException$SerializationException_init_$Create$_0(toString(getKClassFromExpression(this)) + " can't retrieve untyped values");
  };
  protoOf(AbstractDecoder).qq = function () {
    return true;
  };
  protoOf(AbstractDecoder).rq = function () {
    return null;
  };
  protoOf(AbstractDecoder).sq = function () {
    var tmp = this.pq();
    return typeof tmp === 'boolean' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).tq = function () {
    var tmp = this.pq();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).uq = function () {
    var tmp = this.pq();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).vq = function () {
    var tmp = this.pq();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).wq = function () {
    var tmp = this.pq();
    return typeof tmp === 'bigint' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).xq = function () {
    var tmp = this.pq();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).yq = function () {
    var tmp = this.pq();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).zq = function () {
    var tmp = this.pq();
    return tmp instanceof Char ? tmp.w1_1 : THROW_CCE();
  };
  protoOf(AbstractDecoder).ar = function () {
    var tmp = this.pq();
    return typeof tmp === 'string' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).br = function (enumDescriptor) {
    var tmp = this.pq();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).cr = function (descriptor) {
    return this;
  };
  protoOf(AbstractDecoder).dr = function (deserializer, previousValue) {
    return this.er(deserializer);
  };
  protoOf(AbstractDecoder).fr = function (descriptor) {
    return this;
  };
  protoOf(AbstractDecoder).gr = function (descriptor) {
  };
  protoOf(AbstractDecoder).hr = function (descriptor, index) {
    return this.sq();
  };
  protoOf(AbstractDecoder).ir = function (descriptor, index) {
    return this.tq();
  };
  protoOf(AbstractDecoder).jr = function (descriptor, index) {
    return this.uq();
  };
  protoOf(AbstractDecoder).kr = function (descriptor, index) {
    return this.vq();
  };
  protoOf(AbstractDecoder).lr = function (descriptor, index) {
    return this.wq();
  };
  protoOf(AbstractDecoder).mr = function (descriptor, index) {
    return this.xq();
  };
  protoOf(AbstractDecoder).nr = function (descriptor, index) {
    return this.yq();
  };
  protoOf(AbstractDecoder).or = function (descriptor, index) {
    return this.zq();
  };
  protoOf(AbstractDecoder).pr = function (descriptor, index) {
    return this.ar();
  };
  protoOf(AbstractDecoder).qr = function (descriptor, index) {
    return this.cr(descriptor.tp(index));
  };
  protoOf(AbstractDecoder).rr = function (descriptor, index, deserializer, previousValue) {
    return this.dr(deserializer, previousValue);
  };
  protoOf(AbstractDecoder).tr = function (descriptor, index, deserializer, previousValue) {
    // Inline function 'kotlinx.serialization.encoding.decodeIfNullable' call
    var isNullabilitySupported = deserializer.do().ep();
    var tmp;
    if (isNullabilitySupported || this.qq()) {
      tmp = this.dr(deserializer, previousValue);
    } else {
      tmp = this.rq();
    }
    return tmp;
  };
  function AbstractEncoder() {
  }
  protoOf(AbstractEncoder).fr = function (descriptor) {
    return this;
  };
  protoOf(AbstractEncoder).gr = function (descriptor) {
  };
  protoOf(AbstractEncoder).yr = function (descriptor, index) {
    return true;
  };
  protoOf(AbstractEncoder).zr = function (value) {
    throw SerializationException$SerializationException_init_$Create$_0('Non-serializable ' + toString(getKClassFromExpression(value)) + ' is not supported by ' + toString(getKClassFromExpression(this)) + ' encoder');
  };
  protoOf(AbstractEncoder).as = function () {
    throw SerializationException$SerializationException_init_$Create$_0("'null' is not supported by default");
  };
  protoOf(AbstractEncoder).bs = function (value) {
    return this.zr(value);
  };
  protoOf(AbstractEncoder).cs = function (value) {
    return this.zr(value);
  };
  protoOf(AbstractEncoder).ds = function (value) {
    return this.zr(value);
  };
  protoOf(AbstractEncoder).es = function (value) {
    return this.zr(value);
  };
  protoOf(AbstractEncoder).fs = function (value) {
    return this.zr(value);
  };
  protoOf(AbstractEncoder).gs = function (value) {
    return this.zr(value);
  };
  protoOf(AbstractEncoder).hs = function (value) {
    return this.zr(value);
  };
  protoOf(AbstractEncoder).is = function (value) {
    return this.zr(new Char(value));
  };
  protoOf(AbstractEncoder).js = function (value) {
    return this.zr(value);
  };
  protoOf(AbstractEncoder).ks = function (enumDescriptor, index) {
    return this.zr(index);
  };
  protoOf(AbstractEncoder).ls = function (descriptor) {
    return this;
  };
  protoOf(AbstractEncoder).ms = function (descriptor, index, value) {
    if (this.yr(descriptor, index)) {
      this.bs(value);
    }
  };
  protoOf(AbstractEncoder).ns = function (descriptor, index, value) {
    if (this.yr(descriptor, index)) {
      this.cs(value);
    }
  };
  protoOf(AbstractEncoder).os = function (descriptor, index, value) {
    if (this.yr(descriptor, index)) {
      this.ds(value);
    }
  };
  protoOf(AbstractEncoder).ps = function (descriptor, index, value) {
    if (this.yr(descriptor, index)) {
      this.es(value);
    }
  };
  protoOf(AbstractEncoder).qs = function (descriptor, index, value) {
    if (this.yr(descriptor, index)) {
      this.fs(value);
    }
  };
  protoOf(AbstractEncoder).rs = function (descriptor, index, value) {
    if (this.yr(descriptor, index)) {
      this.gs(value);
    }
  };
  protoOf(AbstractEncoder).ss = function (descriptor, index, value) {
    if (this.yr(descriptor, index)) {
      this.hs(value);
    }
  };
  protoOf(AbstractEncoder).ts = function (descriptor, index, value) {
    if (this.yr(descriptor, index)) {
      this.is(value);
    }
  };
  protoOf(AbstractEncoder).us = function (descriptor, index, value) {
    if (this.yr(descriptor, index)) {
      this.js(value);
    }
  };
  protoOf(AbstractEncoder).vs = function (descriptor, index) {
    return this.yr(descriptor, index) ? this.ls(descriptor.tp(index)) : NoOpEncoder$getInstance();
  };
  protoOf(AbstractEncoder).ws = function (descriptor, index, serializer, value) {
    if (this.yr(descriptor, index)) {
      this.xs(serializer, value);
    }
  };
  protoOf(AbstractEncoder).ys = function (descriptor, index, serializer, value) {
    if (this.yr(descriptor, index)) {
      this.zs(serializer, value);
    }
  };
  function Decoder() {
  }
  function CompositeDecoder() {
  }
  function Encoder() {
  }
  function CompositeEncoder() {
  }
  function AbstractPolymorphicSerializer$decodeSequentially($this, compositeDecoder) {
    var klassName = compositeDecoder.pr($this.do(), 0);
    var serializer = findPolymorphicSerializer($this, compositeDecoder, klassName);
    return compositeDecoder.sr($this.do(), 1, serializer);
  }
  function AbstractPolymorphicSerializer() {
  }
  protoOf(AbstractPolymorphicSerializer).vo = function (encoder, value) {
    var actualSerializer = findPolymorphicSerializer_0(this, encoder, value);
    // Inline function 'kotlinx.serialization.encoding.encodeStructure' call
    var descriptor = this.do();
    var composite = encoder.fr(descriptor);
    composite.us(this.do(), 0, actualSerializer.do().lp());
    var tmp = this.do();
    // Inline function 'kotlinx.serialization.internal.cast' call
    var tmp$ret$2 = isInterface(actualSerializer, SerializationStrategy) ? actualSerializer : THROW_CCE();
    composite.ws(tmp, 1, tmp$ret$2, value);
    composite.gr(descriptor);
  };
  protoOf(AbstractPolymorphicSerializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.vo(encoder, tmp);
  };
  protoOf(AbstractPolymorphicSerializer).fo = function (decoder) {
    // Inline function 'kotlinx.serialization.encoding.decodeStructure' call
    var descriptor = this.do();
    var composite = decoder.fr(descriptor);
    var tmp$ret$1;
    $l$block: {
      var klassName = null;
      var value = null;
      if (composite.vr()) {
        tmp$ret$1 = AbstractPolymorphicSerializer$decodeSequentially(this, composite);
        break $l$block;
      }
      mainLoop: while (true) {
        var index = composite.wr(this.do());
        switch (index) {
          case -1:
            break mainLoop;
          case 0:
            klassName = composite.pr(this.do(), index);
            break;
          case 1:
            var tmp0 = klassName;
            var tmp$ret$2;
            $l$block_0: {
              // Inline function 'kotlin.requireNotNull' call
              if (tmp0 == null) {
                var message = 'Cannot read polymorphic value before its type token';
                throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
              } else {
                tmp$ret$2 = tmp0;
                break $l$block_0;
              }
            }

            klassName = tmp$ret$2;
            var serializer = findPolymorphicSerializer(this, composite, klassName);
            value = composite.sr(this.do(), index, serializer);
            break;
          default:
            var tmp0_elvis_lhs = klassName;
            throw SerializationException$SerializationException_init_$Create$_0('Invalid index in polymorphic deserialization of ' + (tmp0_elvis_lhs == null ? 'unknown class' : tmp0_elvis_lhs) + ('\n Expected 0, 1 or DECODE_DONE(-1), but found ' + index));
        }
      }
      var tmp0_0 = value;
      var tmp$ret$4;
      $l$block_1: {
        // Inline function 'kotlin.requireNotNull' call
        if (tmp0_0 == null) {
          var message_0 = 'Polymorphic value has not been read for class ' + klassName;
          throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_0));
        } else {
          tmp$ret$4 = tmp0_0;
          break $l$block_1;
        }
      }
      var tmp = tmp$ret$4;
      tmp$ret$1 = !(tmp == null) ? tmp : THROW_CCE();
    }
    var result = tmp$ret$1;
    composite.gr(descriptor);
    return result;
  };
  protoOf(AbstractPolymorphicSerializer).go = function (decoder, klassName) {
    return decoder.ur().dt(this.ho(), klassName);
  };
  protoOf(AbstractPolymorphicSerializer).io = function (encoder, value) {
    return encoder.ur().et(this.ho(), value);
  };
  function throwSubtypeNotRegistered(subClassName, baseClass) {
    var scope = "in the polymorphic scope of '" + baseClass.o() + "'";
    throw SerializationException$SerializationException_init_$Create$_0(subClassName == null ? 'Class discriminator was missing and no default serializers were registered ' + scope + '.' : "Serializer for subclass '" + subClassName + "' is not found " + scope + '.\n' + ("Check if class with serial name '" + subClassName + "' exists and serializer is registered in a corresponding SerializersModule.\n") + ("To be registered automatically, class '" + subClassName + "' has to be '@Serializable', and the base class '" + baseClass.o() + "' has to be sealed and '@Serializable'."));
  }
  function throwSubtypeNotRegistered_0(subClass, baseClass) {
    var tmp0_elvis_lhs = subClass.o();
    throwSubtypeNotRegistered(tmp0_elvis_lhs == null ? toString(subClass) : tmp0_elvis_lhs, baseClass);
  }
  var NothingSerializer$instance;
  function NothingSerializer$getInstance() {
    if (NothingSerializer$instance == null)
      new NothingSerializer_0();
    return NothingSerializer$instance;
  }
  function NothingSerializer_0() {
    NothingSerializer$instance = this;
    this.ft_1 = NothingSerialDescriptor$getInstance();
  }
  protoOf(NothingSerializer_0).do = function () {
    return this.ft_1;
  };
  protoOf(NothingSerializer_0).gt = function (encoder, value) {
    throw SerializationException$SerializationException_init_$Create$_0("'kotlin.Nothing' cannot be serialized");
  };
  protoOf(NothingSerializer_0).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    var tmp_0;
    if (false) {
      tmp_0 = tmp;
    } else {
      tmp_0 = THROW_CCE();
    }
    return this.gt(encoder, tmp_0);
  };
  protoOf(NothingSerializer_0).fo = function (decoder) {
    throw SerializationException$SerializationException_init_$Create$_0("'kotlin.Nothing' does not have instances");
  };
  var DurationSerializer$instance;
  function DurationSerializer$getInstance() {
    if (DurationSerializer$instance == null)
      new DurationSerializer();
    return DurationSerializer$instance;
  }
  function DurationSerializer() {
    DurationSerializer$instance = this;
    this.ht_1 = new PrimitiveSerialDescriptor_0('kotlin.time.Duration', PrimitiveKind$STRING$getInstance());
  }
  protoOf(DurationSerializer).do = function () {
    return this.ht_1;
  };
  protoOf(DurationSerializer).it = function (encoder, value) {
    encoder.js(Duration$toIsoString_impl_5nxjoi(value));
  };
  protoOf(DurationSerializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.it(encoder, tmp instanceof Duration ? tmp.uk_1 : THROW_CCE());
  };
  protoOf(DurationSerializer).jt = function (decoder) {
    return Duration$Companion$getInstance().vk(decoder.ar());
  };
  protoOf(DurationSerializer).fo = function (decoder) {
    return new Duration(this.jt(decoder));
  };
  var InstantSerializer$instance;
  function InstantSerializer$getInstance() {
    if (InstantSerializer$instance == null)
      new InstantSerializer();
    return InstantSerializer$instance;
  }
  function InstantSerializer() {
    InstantSerializer$instance = this;
    this.kt_1 = new PrimitiveSerialDescriptor_0('kotlin.time.Instant', PrimitiveKind$STRING$getInstance());
  }
  protoOf(InstantSerializer).do = function () {
    return this.kt_1;
  };
  protoOf(InstantSerializer).lt = function (encoder, value) {
    encoder.js(value.toString());
  };
  protoOf(InstantSerializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.lt(encoder, tmp instanceof Instant ? tmp : THROW_CCE());
  };
  protoOf(InstantSerializer).fo = function (decoder) {
    return Instant$Companion$getInstance().il(decoder.ar());
  };
  var UuidSerializer$instance;
  function UuidSerializer$getInstance() {
    if (UuidSerializer$instance == null)
      new UuidSerializer();
    return UuidSerializer$instance;
  }
  function UuidSerializer() {
    UuidSerializer$instance = this;
    this.mt_1 = new PrimitiveSerialDescriptor_0('kotlin.uuid.Uuid', PrimitiveKind$STRING$getInstance());
  }
  protoOf(UuidSerializer).do = function () {
    return this.mt_1;
  };
  protoOf(UuidSerializer).nt = function (encoder, value) {
    encoder.js(value.toString());
  };
  protoOf(UuidSerializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.nt(encoder, tmp instanceof Uuid ? tmp : THROW_CCE());
  };
  protoOf(UuidSerializer).fo = function (decoder) {
    return Uuid$Companion$getInstance().om(decoder.ar());
  };
  function CachedNames() {
  }
  function ArrayClassDesc(elementDesc) {
    ListLikeDescriptor.call(this, elementDesc);
  }
  protoOf(ArrayClassDesc).lp = function () {
    return 'kotlin.Array';
  };
  function ArrayListClassDesc(elementDesc) {
    ListLikeDescriptor.call(this, elementDesc);
  }
  protoOf(ArrayListClassDesc).lp = function () {
    return 'kotlin.collections.ArrayList';
  };
  function HashSetClassDesc(elementDesc) {
    ListLikeDescriptor.call(this, elementDesc);
  }
  protoOf(HashSetClassDesc).lp = function () {
    return 'kotlin.collections.HashSet';
  };
  function LinkedHashSetClassDesc(elementDesc) {
    ListLikeDescriptor.call(this, elementDesc);
  }
  protoOf(LinkedHashSetClassDesc).lp = function () {
    return 'kotlin.collections.LinkedHashSet';
  };
  function HashMapClassDesc(keyDesc, valueDesc) {
    MapLikeDescriptor.call(this, 'kotlin.collections.HashMap', keyDesc, valueDesc);
  }
  function LinkedHashMapClassDesc(keyDesc, valueDesc) {
    MapLikeDescriptor.call(this, 'kotlin.collections.LinkedHashMap', keyDesc, valueDesc);
  }
  function ListLikeDescriptor(elementDescriptor) {
    this.qt_1 = elementDescriptor;
    this.rt_1 = 1;
  }
  protoOf(ListLikeDescriptor).mp = function () {
    return StructureKind$LIST$getInstance();
  };
  protoOf(ListLikeDescriptor).op = function () {
    return this.rt_1;
  };
  protoOf(ListLikeDescriptor).qp = function (index) {
    requireNonNegativeIndex(index, this.lp());
    return index.toString();
  };
  protoOf(ListLikeDescriptor).rp = function (name) {
    var tmp0_safe_receiver = toIntOrNull(name);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      var tmp_0;
      if (tmp0_safe_receiver >= 0) {
        tmp_0 = tmp0_safe_receiver;
      } else {
        tmp_0 = null;
      }
      tmp = tmp_0;
    }
    var tmp1_elvis_lhs = tmp;
    return tmp1_elvis_lhs == null ? -3 : tmp1_elvis_lhs;
  };
  protoOf(ListLikeDescriptor).up = function (index) {
    requireNonNegativeIndex(index, this.lp());
    return false;
  };
  protoOf(ListLikeDescriptor).sp = function (index) {
    requireNonNegativeIndex(index, this.lp());
    return emptyList();
  };
  protoOf(ListLikeDescriptor).tp = function (index) {
    requireNonNegativeIndex(index, this.lp());
    return this.qt_1;
  };
  protoOf(ListLikeDescriptor).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof ListLikeDescriptor))
      return false;
    if (equals(this.qt_1, other.qt_1) && this.lp() === other.lp())
      return true;
    return false;
  };
  protoOf(ListLikeDescriptor).hashCode = function () {
    return imul(hashCode(this.qt_1), 31) + getStringHashCode(this.lp()) | 0;
  };
  protoOf(ListLikeDescriptor).toString = function () {
    return this.lp() + '(' + toString(this.qt_1) + ')';
  };
  function MapLikeDescriptor(serialName, keyDescriptor, valueDescriptor) {
    this.yt_1 = serialName;
    this.zt_1 = keyDescriptor;
    this.au_1 = valueDescriptor;
    this.bu_1 = 2;
  }
  protoOf(MapLikeDescriptor).lp = function () {
    return this.yt_1;
  };
  protoOf(MapLikeDescriptor).mp = function () {
    return StructureKind$MAP$getInstance();
  };
  protoOf(MapLikeDescriptor).op = function () {
    return this.bu_1;
  };
  protoOf(MapLikeDescriptor).qp = function (index) {
    requireNonNegativeIndex(index, this.lp());
    return index.toString();
  };
  protoOf(MapLikeDescriptor).rp = function (name) {
    var tmp0_safe_receiver = toIntOrNull(name);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      var tmp_0;
      if (tmp0_safe_receiver >= 0) {
        tmp_0 = tmp0_safe_receiver;
      } else {
        tmp_0 = null;
      }
      tmp = tmp_0;
    }
    var tmp1_elvis_lhs = tmp;
    return tmp1_elvis_lhs == null ? -3 : tmp1_elvis_lhs;
  };
  protoOf(MapLikeDescriptor).up = function (index) {
    requireNonNegativeIndex(index, this.lp());
    return false;
  };
  protoOf(MapLikeDescriptor).sp = function (index) {
    requireNonNegativeIndex(index, this.lp());
    return emptyList();
  };
  protoOf(MapLikeDescriptor).tp = function (index) {
    requireNonNegativeIndex(index, this.lp());
    switch (index % 2 | 0) {
      case 0:
        var tmp = this.zt_1;
        break;
      case 1:
        tmp = this.au_1;
        break;
      default:
        // Inline function 'kotlin.error' call

        var message = 'Unreached';
        throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    return tmp;
  };
  protoOf(MapLikeDescriptor).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof MapLikeDescriptor))
      return false;
    if (!(this.lp() === other.lp()))
      return false;
    if (!equals(this.zt_1, other.zt_1))
      return false;
    if (!equals(this.au_1, other.au_1))
      return false;
    return true;
  };
  protoOf(MapLikeDescriptor).hashCode = function () {
    var result = getStringHashCode(this.lp());
    result = imul(31, result) + hashCode(this.zt_1) | 0;
    result = imul(31, result) + hashCode(this.au_1) | 0;
    return result;
  };
  protoOf(MapLikeDescriptor).toString = function () {
    return this.lp() + '(' + toString(this.zt_1) + ', ' + toString(this.au_1) + ')';
  };
  function requireNonNegativeIndex(index, name) {
    if (index < 0)
      throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$('Illegal index ' + index + ', ' + name + ' expects only non-negative indices');
  }
  function PrimitiveArrayDescriptor(primitive) {
    ListLikeDescriptor.call(this, primitive);
    this.eu_1 = primitive.lp() + 'Array';
  }
  protoOf(PrimitiveArrayDescriptor).lp = function () {
    return this.eu_1;
  };
  function ReferenceArraySerializer(kClass, eSerializer) {
    CollectionLikeSerializer.call(this, eSerializer);
    this.gu_1 = kClass;
    this.hu_1 = new ArrayClassDesc(eSerializer.do());
  }
  protoOf(ReferenceArraySerializer).do = function () {
    return this.hu_1;
  };
  protoOf(ReferenceArraySerializer).iu = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(ReferenceArraySerializer).ju = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.iu(isArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).ku = function (_this__u8e3s4) {
    return arrayIterator(_this__u8e3s4);
  };
  protoOf(ReferenceArraySerializer).lu = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.ku(isArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).mu = function (initialCapacityHint) {
    if (initialCapacityHint === -1) {
      // Inline function 'kotlin.collections.arrayListOf' call
      return ArrayList$ArrayList_init_$Create$_0();
    }
    return ArrayList$ArrayList_init_$Create$(initialCapacityHint);
  };
  protoOf(ReferenceArraySerializer).nu = function (_this__u8e3s4) {
    return _this__u8e3s4.e1();
  };
  protoOf(ReferenceArraySerializer).ou = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.nu(tmp instanceof ArrayList ? tmp : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).pu = function (_this__u8e3s4) {
    return toNativeArrayImpl(_this__u8e3s4, this.gu_1);
  };
  protoOf(ReferenceArraySerializer).qu = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.pu(tmp instanceof ArrayList ? tmp : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).ru = function (_this__u8e3s4, expectedSize) {
    var expectedCapacity = coerceAtLeast(expectedSize, 0);
    // Inline function 'kotlin.also' call
    var this_0 = ArrayList$ArrayList_init_$Create$(expectedCapacity);
    addAll(this_0, _this__u8e3s4);
    return this_0;
  };
  protoOf(ReferenceArraySerializer).su = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.ru(isArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(ReferenceArraySerializer).tu = function (_this__u8e3s4, index, element) {
    _this__u8e3s4.t2(index, element);
  };
  protoOf(ReferenceArraySerializer).uu = function (_this__u8e3s4, index, element) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.tu(tmp instanceof ArrayList ? tmp : THROW_CCE(), index, element);
  };
  function ArrayListSerializer(element) {
    CollectionSerializer.call(this, element);
    this.cv_1 = new ArrayListClassDesc(element.do());
  }
  protoOf(ArrayListSerializer).do = function () {
    return this.cv_1;
  };
  protoOf(ArrayListSerializer).mu = function (initialCapacityHint) {
    if (initialCapacityHint === -1) {
      // Inline function 'kotlin.collections.arrayListOf' call
      return ArrayList$ArrayList_init_$Create$_0();
    }
    return ArrayList$ArrayList_init_$Create$(initialCapacityHint);
  };
  protoOf(ArrayListSerializer).dv = function (_this__u8e3s4) {
    return _this__u8e3s4.e1();
  };
  protoOf(ArrayListSerializer).ou = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.dv(tmp instanceof ArrayList ? tmp : THROW_CCE());
  };
  protoOf(ArrayListSerializer).ev = function (_this__u8e3s4) {
    return _this__u8e3s4;
  };
  protoOf(ArrayListSerializer).qu = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.ev(tmp instanceof ArrayList ? tmp : THROW_CCE());
  };
  protoOf(ArrayListSerializer).fv = function (_this__u8e3s4, expectedSize) {
    if (_this__u8e3s4 instanceof ArrayList) {
      // Inline function 'kotlin.also' call
      _this__u8e3s4.f5(expectedSize);
      return _this__u8e3s4;
    }
    if (expectedSize === _this__u8e3s4.e1())
      return ArrayList$ArrayList_init_$Create$_1(_this__u8e3s4);
    // Inline function 'kotlin.also' call
    var this_0 = ArrayList$ArrayList_init_$Create$(expectedSize);
    this_0.i1(_this__u8e3s4);
    return this_0;
  };
  protoOf(ArrayListSerializer).su = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.fv(isInterface(tmp, KtList) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(ArrayListSerializer).gv = function (_this__u8e3s4, index, element) {
    _this__u8e3s4.t2(index, element);
  };
  protoOf(ArrayListSerializer).uu = function (_this__u8e3s4, index, element) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.gv(tmp instanceof ArrayList ? tmp : THROW_CCE(), index, element);
  };
  function HashSetSerializer(eSerializer) {
    CollectionSerializer.call(this, eSerializer);
    this.lv_1 = new HashSetClassDesc(eSerializer.do());
  }
  protoOf(HashSetSerializer).do = function () {
    return this.lv_1;
  };
  protoOf(HashSetSerializer).mu = function (initialCapacityHint) {
    if (initialCapacityHint === -1)
      return HashSet$HashSet_init_$Create$();
    return newHashSet(initialCapacityHint);
  };
  protoOf(HashSetSerializer).mv = function (_this__u8e3s4) {
    return _this__u8e3s4.e1();
  };
  protoOf(HashSetSerializer).ou = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.mv(tmp instanceof HashSet ? tmp : THROW_CCE());
  };
  protoOf(HashSetSerializer).nv = function (_this__u8e3s4) {
    return _this__u8e3s4;
  };
  protoOf(HashSetSerializer).qu = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.nv(tmp instanceof HashSet ? tmp : THROW_CCE());
  };
  protoOf(HashSetSerializer).ov = function (_this__u8e3s4, expectedSize) {
    if (_this__u8e3s4 instanceof HashSet)
      return _this__u8e3s4;
    if (expectedSize <= _this__u8e3s4.e1())
      return HashSet$HashSet_init_$Create$_0(_this__u8e3s4);
    // Inline function 'kotlin.also' call
    var this_0 = newHashSet(expectedSize);
    this_0.i1(_this__u8e3s4);
    return this_0;
  };
  protoOf(HashSetSerializer).su = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.ov(isInterface(tmp, KtSet) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(HashSetSerializer).pv = function (_this__u8e3s4, index, element) {
    _this__u8e3s4.c1(element);
  };
  protoOf(HashSetSerializer).uu = function (_this__u8e3s4, index, element) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.pv(tmp instanceof HashSet ? tmp : THROW_CCE(), index, element);
  };
  function LinkedHashSetSerializer(eSerializer) {
    CollectionSerializer.call(this, eSerializer);
    this.rv_1 = new LinkedHashSetClassDesc(eSerializer.do());
  }
  protoOf(LinkedHashSetSerializer).do = function () {
    return this.rv_1;
  };
  protoOf(LinkedHashSetSerializer).mu = function (initialCapacityHint) {
    if (initialCapacityHint === -1) {
      // Inline function 'kotlin.collections.linkedSetOf' call
      return LinkedHashSet$LinkedHashSet_init_$Create$();
    }
    return newLinkedHashSet(initialCapacityHint);
  };
  protoOf(LinkedHashSetSerializer).sv = function (_this__u8e3s4) {
    return _this__u8e3s4.e1();
  };
  protoOf(LinkedHashSetSerializer).ou = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.sv(tmp instanceof LinkedHashSet ? tmp : THROW_CCE());
  };
  protoOf(LinkedHashSetSerializer).tv = function (_this__u8e3s4) {
    return _this__u8e3s4;
  };
  protoOf(LinkedHashSetSerializer).qu = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.tv(tmp instanceof LinkedHashSet ? tmp : THROW_CCE());
  };
  protoOf(LinkedHashSetSerializer).ov = function (_this__u8e3s4, expectedSize) {
    if (_this__u8e3s4 instanceof LinkedHashSet)
      return _this__u8e3s4;
    if (expectedSize <= _this__u8e3s4.e1())
      return LinkedHashSet$LinkedHashSet_init_$Create$_0(_this__u8e3s4);
    // Inline function 'kotlin.also' call
    var this_0 = newLinkedHashSet(expectedSize);
    this_0.i1(_this__u8e3s4);
    return this_0;
  };
  protoOf(LinkedHashSetSerializer).su = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.ov(isInterface(tmp, KtSet) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(LinkedHashSetSerializer).uv = function (_this__u8e3s4, index, element) {
    _this__u8e3s4.c1(element);
  };
  protoOf(LinkedHashSetSerializer).uu = function (_this__u8e3s4, index, element) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.uv(tmp instanceof LinkedHashSet ? tmp : THROW_CCE(), index, element);
  };
  function HashMapSerializer(kSerializer, vSerializer) {
    MapLikeSerializer.call(this, kSerializer, vSerializer);
    this.xv_1 = new HashMapClassDesc(kSerializer.do(), vSerializer.do());
  }
  protoOf(HashMapSerializer).do = function () {
    return this.xv_1;
  };
  protoOf(HashMapSerializer).yv = function (_this__u8e3s4) {
    return _this__u8e3s4.e1();
  };
  protoOf(HashMapSerializer).ju = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.yv(isInterface(tmp, KtMap) ? tmp : THROW_CCE());
  };
  protoOf(HashMapSerializer).zv = function (_this__u8e3s4) {
    // Inline function 'kotlin.collections.iterator' call
    return _this__u8e3s4.l1().t();
  };
  protoOf(HashMapSerializer).lu = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.zv(isInterface(tmp, KtMap) ? tmp : THROW_CCE());
  };
  protoOf(HashMapSerializer).mu = function (initialCapacityHint) {
    if (initialCapacityHint === -1)
      return HashMap$HashMap_init_$Create$();
    return newHashMap(initialCapacityHint);
  };
  protoOf(HashMapSerializer).aw = function (_this__u8e3s4) {
    return imul(_this__u8e3s4.e1(), 2);
  };
  protoOf(HashMapSerializer).ou = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.aw(tmp instanceof HashMap ? tmp : THROW_CCE());
  };
  protoOf(HashMapSerializer).bw = function (_this__u8e3s4) {
    return _this__u8e3s4;
  };
  protoOf(HashMapSerializer).qu = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.bw(tmp instanceof HashMap ? tmp : THROW_CCE());
  };
  protoOf(HashMapSerializer).cw = function (_this__u8e3s4, expectedSize) {
    if (_this__u8e3s4 instanceof HashMap)
      return _this__u8e3s4;
    if (expectedSize <= _this__u8e3s4.e1())
      return HashMap$HashMap_init_$Create$_0(_this__u8e3s4);
    // Inline function 'kotlin.also' call
    var this_0 = newHashMap(expectedSize);
    this_0.x2(_this__u8e3s4);
    return this_0;
  };
  protoOf(HashMapSerializer).su = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.cw(isInterface(tmp, KtMap) ? tmp : THROW_CCE(), expectedSize);
  };
  function LinkedHashMapSerializer(kSerializer, vSerializer) {
    MapLikeSerializer.call(this, kSerializer, vSerializer);
    this.jw_1 = new LinkedHashMapClassDesc(kSerializer.do(), vSerializer.do());
  }
  protoOf(LinkedHashMapSerializer).do = function () {
    return this.jw_1;
  };
  protoOf(LinkedHashMapSerializer).yv = function (_this__u8e3s4) {
    return _this__u8e3s4.e1();
  };
  protoOf(LinkedHashMapSerializer).ju = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.yv(isInterface(tmp, KtMap) ? tmp : THROW_CCE());
  };
  protoOf(LinkedHashMapSerializer).zv = function (_this__u8e3s4) {
    // Inline function 'kotlin.collections.iterator' call
    return _this__u8e3s4.l1().t();
  };
  protoOf(LinkedHashMapSerializer).lu = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.zv(isInterface(tmp, KtMap) ? tmp : THROW_CCE());
  };
  protoOf(LinkedHashMapSerializer).mu = function (initialCapacityHint) {
    if (initialCapacityHint === -1)
      return LinkedHashMap$LinkedHashMap_init_$Create$();
    return newLinkedHashMap(initialCapacityHint);
  };
  protoOf(LinkedHashMapSerializer).kw = function (_this__u8e3s4) {
    return imul(_this__u8e3s4.e1(), 2);
  };
  protoOf(LinkedHashMapSerializer).ou = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.kw(tmp instanceof LinkedHashMap ? tmp : THROW_CCE());
  };
  protoOf(LinkedHashMapSerializer).lw = function (_this__u8e3s4) {
    return _this__u8e3s4;
  };
  protoOf(LinkedHashMapSerializer).qu = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.lw(tmp instanceof LinkedHashMap ? tmp : THROW_CCE());
  };
  protoOf(LinkedHashMapSerializer).cw = function (_this__u8e3s4, expectedSize) {
    if (_this__u8e3s4 instanceof LinkedHashMap)
      return _this__u8e3s4;
    if (expectedSize <= _this__u8e3s4.e1())
      return LinkedHashMap$LinkedHashMap_init_$Create$_0(_this__u8e3s4);
    // Inline function 'kotlin.also' call
    var this_0 = newLinkedHashMap(expectedSize);
    this_0.x2(_this__u8e3s4);
    return this_0;
  };
  protoOf(LinkedHashMapSerializer).su = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.cw(isInterface(tmp, KtMap) ? tmp : THROW_CCE(), expectedSize);
  };
  function CollectionLikeSerializer(elementSerializer) {
    AbstractCollectionSerializer.call(this);
    this.vu_1 = elementSerializer;
  }
  protoOf(CollectionLikeSerializer).wu = function (encoder, value) {
    var size = this.ju(value);
    // Inline function 'kotlinx.serialization.encoding.encodeCollection' call
    var descriptor = this.do();
    var composite = encoder.bt(descriptor, size);
    var iterator = this.lu(value);
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        composite.ws(this.do(), index, this.vu_1, iterator.v());
      }
       while (inductionVariable < size);
    composite.gr(descriptor);
  };
  protoOf(CollectionLikeSerializer).eo = function (encoder, value) {
    return this.wu(encoder, value);
  };
  protoOf(CollectionLikeSerializer).xu = function (decoder, builder, startIndex, size) {
    // Inline function 'kotlin.require' call
    if (!(size >= 0)) {
      var message = 'Size must be known in advance when using READ_ALL';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        this.yu(decoder, startIndex + index | 0, builder, false);
      }
       while (inductionVariable < size);
  };
  protoOf(CollectionLikeSerializer).yu = function (decoder, index, builder, checkIndex) {
    this.uu(builder, index, decoder.sr(this.do(), index, this.vu_1));
  };
  function CollectionSerializer(element) {
    CollectionLikeSerializer.call(this, element);
  }
  protoOf(CollectionSerializer).iv = function (_this__u8e3s4) {
    return _this__u8e3s4.e1();
  };
  protoOf(CollectionSerializer).ju = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.iv(isInterface(tmp, Collection) ? tmp : THROW_CCE());
  };
  protoOf(CollectionSerializer).jv = function (_this__u8e3s4) {
    return _this__u8e3s4.t();
  };
  protoOf(CollectionSerializer).lu = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.jv(isInterface(tmp, Collection) ? tmp : THROW_CCE());
  };
  function newHashSet(expectedCapacity) {
    var capacity = estimateCapacityForHashMap(expectedCapacity);
    return HashSet$HashSet_init_$Create$_1(capacity);
  }
  function newLinkedHashSet(expectedCapacity) {
    var capacity = estimateCapacityForHashMap(expectedCapacity);
    return LinkedHashSet$LinkedHashSet_init_$Create$_1(capacity);
  }
  function MapLikeSerializer(keySerializer, valueSerializer) {
    AbstractCollectionSerializer.call(this);
    this.dw_1 = keySerializer;
    this.ew_1 = valueSerializer;
  }
  protoOf(MapLikeSerializer).fw = function (decoder, builder, startIndex, size) {
    // Inline function 'kotlin.require' call
    if (!(size >= 0)) {
      var message = 'Size must be known in advance when using READ_ALL';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    var progression = step(until(0, imul(size, 2)), 2);
    var inductionVariable = progression.q1_1;
    var last = progression.r1_1;
    var step_0 = progression.s1_1;
    if (step_0 > 0 && inductionVariable <= last || (step_0 < 0 && last <= inductionVariable))
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + step_0 | 0;
        this.gw(decoder, startIndex + index | 0, builder, false);
      }
       while (!(index === last));
  };
  protoOf(MapLikeSerializer).xu = function (decoder, builder, startIndex, size) {
    var tmp = ensureNotNull(builder);
    return this.fw(decoder, isInterface(tmp, KtMutableMap) ? tmp : THROW_CCE(), startIndex, size);
  };
  protoOf(MapLikeSerializer).gw = function (decoder, index, builder, checkIndex) {
    var key = decoder.sr(this.do(), index, this.dw_1);
    var tmp;
    if (checkIndex) {
      // Inline function 'kotlin.also' call
      var this_0 = decoder.wr(this.do());
      // Inline function 'kotlin.require' call
      if (!(this_0 === (index + 1 | 0))) {
        var message = 'Value must follow key in a map, index for key: ' + index + ', returned index for value: ' + this_0;
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
      }
      tmp = this_0;
    } else {
      tmp = index + 1 | 0;
    }
    var vIndex = tmp;
    var tmp_0;
    var tmp_1;
    if (builder.l2(key)) {
      tmp_1 = !(this.ew_1.do().mp() instanceof PrimitiveKind);
    } else {
      tmp_1 = false;
    }
    if (tmp_1) {
      tmp_0 = decoder.rr(this.do(), vIndex, this.ew_1, getValue(builder, key));
    } else {
      tmp_0 = decoder.sr(this.do(), vIndex, this.ew_1);
    }
    var value = tmp_0;
    // Inline function 'kotlin.collections.set' call
    builder.v2(key, value);
  };
  protoOf(MapLikeSerializer).yu = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.gw(decoder, index, isInterface(tmp, KtMutableMap) ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(MapLikeSerializer).wu = function (encoder, value) {
    var size = this.ju(value);
    // Inline function 'kotlinx.serialization.encoding.encodeCollection' call
    var descriptor = this.do();
    var composite = encoder.bt(descriptor, size);
    var iterator = this.lu(value);
    var index = 0;
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s = iterator;
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      // Inline function 'kotlin.collections.component1' call
      var k = element.m1();
      // Inline function 'kotlin.collections.component2' call
      var v = element.n1();
      var tmp = this.do();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      composite.ws(tmp, _unary__edvuaz, this.dw_1, k);
      var tmp_0 = this.do();
      var _unary__edvuaz_0 = index;
      index = _unary__edvuaz_0 + 1 | 0;
      composite.ws(tmp_0, _unary__edvuaz_0, this.ew_1, v);
    }
    composite.gr(descriptor);
  };
  protoOf(MapLikeSerializer).eo = function (encoder, value) {
    return this.wu(encoder, value);
  };
  function newHashMap(expectedCapacity) {
    var capacity = estimateCapacityForHashMap(expectedCapacity);
    return HashMap$HashMap_init_$Create$_1(capacity);
  }
  function newLinkedHashMap(expectedCapacity) {
    var capacity = estimateCapacityForHashMap(expectedCapacity);
    return LinkedHashMap$LinkedHashMap_init_$Create$_1(capacity);
  }
  function AbstractCollectionSerializer() {
  }
  protoOf(AbstractCollectionSerializer).av = function (decoder, previous) {
    var compositeDecoder = decoder.fr(this.do());
    var expectedSize = compositeDecoder.xr(this.do());
    // Inline function 'kotlin.require' call
    if (!(expectedSize >= -1)) {
      var message = 'Decoded collection size should be either non-negative, or -1 (meaning, unknown). Was: ' + expectedSize;
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    var tmp;
    if (!(previous == null)) {
      tmp = this.su(previous, this.ju(previous) + coerceAtLeast(expectedSize, 0) | 0);
    } else {
      tmp = this.mu(expectedSize);
    }
    var builder = tmp;
    var startIndex = this.ou(builder);
    if (compositeDecoder.vr()) {
      this.xu(compositeDecoder, builder, startIndex, expectedSize);
    } else {
      $l$loop: while (true) {
        var index = compositeDecoder.wr(this.do());
        if (index === -1)
          break $l$loop;
        this.zu(compositeDecoder, startIndex + index | 0, builder);
      }
    }
    compositeDecoder.gr(this.do());
    return this.qu(builder);
  };
  protoOf(AbstractCollectionSerializer).fo = function (decoder) {
    return this.av(decoder, null);
  };
  protoOf(AbstractCollectionSerializer).zu = function (decoder, index, builder, checkIndex, $super) {
    checkIndex = checkIndex === VOID ? true : checkIndex;
    var tmp;
    if ($super === VOID) {
      this.yu(decoder, index, builder, checkIndex);
      tmp = Unit$instance;
    } else {
      tmp = $super.yu.call(this, decoder, index, builder, checkIndex);
    }
    return tmp;
  };
  function PrimitiveArraySerializer(primitiveSerializer) {
    CollectionLikeSerializer.call(this, primitiveSerializer);
    this.nw_1 = new PrimitiveArrayDescriptor(primitiveSerializer.do());
  }
  protoOf(PrimitiveArraySerializer).do = function () {
    return this.nw_1;
  };
  protoOf(PrimitiveArraySerializer).ow = function (_this__u8e3s4) {
    return _this__u8e3s4.pw();
  };
  protoOf(PrimitiveArraySerializer).ou = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.ow(tmp instanceof PrimitiveArrayBuilder ? tmp : THROW_CCE());
  };
  protoOf(PrimitiveArraySerializer).qw = function (_this__u8e3s4) {
    return _this__u8e3s4.rw();
  };
  protoOf(PrimitiveArraySerializer).qu = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.qw(tmp instanceof PrimitiveArrayBuilder ? tmp : THROW_CCE());
  };
  protoOf(PrimitiveArraySerializer).sw = function (_this__u8e3s4) {
    // Inline function 'kotlin.error' call
    var message = 'This method lead to boxing and must not be used, use writeContents instead';
    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
  };
  protoOf(PrimitiveArraySerializer).lu = function (_this__u8e3s4) {
    return this.sw(_this__u8e3s4);
  };
  protoOf(PrimitiveArraySerializer).tw = function (_this__u8e3s4, index, element) {
    // Inline function 'kotlin.error' call
    var message = 'This method lead to boxing and must not be used, use Builder.append instead';
    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
  };
  protoOf(PrimitiveArraySerializer).uu = function (_this__u8e3s4, index, element) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.tw(tmp instanceof PrimitiveArrayBuilder ? tmp : THROW_CCE(), index, element);
  };
  protoOf(PrimitiveArraySerializer).mu = function (initialCapacityHint) {
    if (initialCapacityHint === -1)
      return this.uw();
    return this.vw(initialCapacityHint);
  };
  protoOf(PrimitiveArraySerializer).yw = function (encoder, value) {
    var size = this.ju(value);
    // Inline function 'kotlinx.serialization.encoding.encodeCollection' call
    var descriptor = this.nw_1;
    var composite = encoder.bt(descriptor, size);
    this.xw(composite, value, size);
    composite.gr(descriptor);
  };
  protoOf(PrimitiveArraySerializer).eo = function (encoder, value) {
    return this.yw(encoder, value);
  };
  protoOf(PrimitiveArraySerializer).wu = function (encoder, value) {
    return this.yw(encoder, value);
  };
  protoOf(PrimitiveArraySerializer).fo = function (decoder) {
    return this.av(decoder, null);
  };
  function PrimitiveArrayBuilder() {
  }
  protoOf(PrimitiveArrayBuilder).ax = function (requiredCapacity, $super) {
    requiredCapacity = requiredCapacity === VOID ? this.pw() + 1 | 0 : requiredCapacity;
    var tmp;
    if ($super === VOID) {
      this.zw(requiredCapacity);
      tmp = Unit$instance;
    } else {
      tmp = $super.zw.call(this, requiredCapacity);
    }
    return tmp;
  };
  var ElementMarker$Companion$instance;
  function ElementMarker$Companion$getInstance() {
    ElementMarker$static_init();
    return ElementMarker$Companion$instance;
  }
  var ElementMarker$static_init_state;
  function ElementMarker$static_init() {
    var state = ElementMarker$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ElementMarker);
    }
    ElementMarker$static_init_state = 0;
    try {
      if (ElementMarker$Companion$instance == null)
        new ElementMarker$Companion();
    } catch ($p) {
      var reason = $p;
      ElementMarker$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function ElementMarker$Companion() {
    ElementMarker$Companion$instance = this;
    this.bx_1 = new BigInt64Array(0);
  }
  function ElementMarker$prepareHighMarksArray($this, elementsCount) {
    var slotsCount = (elementsCount - 1 | 0) >>> 6 | 0;
    var elementsInLastSlot = elementsCount & 63;
    var highMarks = new BigInt64Array(slotsCount);
    if (!(elementsInLastSlot === 0)) {
      highMarks[get_lastIndex(highMarks)] = shiftLeft(-1n, elementsCount);
    }
    return highMarks;
  }
  function ElementMarker$markHigh($this, index) {
    var slot = (index >>> 6 | 0) - 1 | 0;
    var offsetInSlot = index & 63;
    $this.fx_1[slot] = $this.fx_1[slot] | shiftLeft(1n, offsetInSlot);
  }
  function ElementMarker$nextUnmarkedHighIndex($this) {
    var inductionVariable = 0;
    var last = $this.fx_1.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var slot = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var slotOffset = imul(slot + 1 | 0, 64);
        var slotMarks = $this.fx_1[slot];
        while (!(slotMarks === -1n)) {
          var indexInSlot = countTrailingZeroBits(~slotMarks);
          slotMarks = slotMarks | shiftLeft(1n, indexInSlot);
          var index = slotOffset + indexInSlot | 0;
          if ($this.dx_1($this.cx_1, index)) {
            $this.fx_1[slot] = slotMarks;
            return index;
          }
        }
        $this.fx_1[slot] = slotMarks;
      }
       while (inductionVariable <= last);
    return -1;
  }
  function ElementMarker(descriptor, readIfAbsent) {
    ElementMarker$Companion$getInstance();
    ElementMarker$static_init();
    this.cx_1 = descriptor;
    this.dx_1 = readIfAbsent;
    var elementsCount = this.cx_1.op();
    if (elementsCount <= 64) {
      var tmp;
      if (elementsCount === 64) {
        tmp = 0n;
      } else {
        tmp = shiftLeft(-1n, elementsCount);
      }
      this.ex_1 = tmp;
      this.fx_1 = ElementMarker$Companion$getInstance().bx_1;
    } else {
      this.ex_1 = 0n;
      this.fx_1 = ElementMarker$prepareHighMarksArray(this, elementsCount);
    }
  }
  protoOf(ElementMarker).gx = function (index) {
    if (index < 64) {
      this.ex_1 = this.ex_1 | shiftLeft(1n, index);
    } else {
      ElementMarker$markHigh(this, index);
    }
  };
  protoOf(ElementMarker).hx = function () {
    var elementsCount = this.cx_1.op();
    while (!(this.ex_1 === -1n)) {
      var index = countTrailingZeroBits(~this.ex_1);
      this.ex_1 = this.ex_1 | shiftLeft(1n, index);
      if (this.dx_1(this.cx_1, index)) {
        return index;
      }
    }
    if (elementsCount > 64) {
      return ElementMarker$nextUnmarkedHighIndex(this);
    }
    return -1;
  };
  function createSimpleEnumSerializer(serialName, values) {
    return new EnumSerializer(serialName, values);
  }
  function EnumSerializer$createUnmarkedDescriptor($this, serialName) {
    var d = new EnumDescriptor(serialName, $this.ix_1.length);
    // Inline function 'kotlin.collections.forEach' call
    var indexedObject = $this.ix_1;
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var element = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      d.xx(element.z_1);
    }
    return d;
  }
  function EnumSerializer$EnumSerializer$descriptor$delegate$lambda(this$0, $serialName) {
    return function () {
      var tmp0_elvis_lhs = this$0.jx_1;
      return tmp0_elvis_lhs == null ? EnumSerializer$createUnmarkedDescriptor(this$0, $serialName) : tmp0_elvis_lhs;
    };
  }
  function EnumSerializer$EnumSerializer$_get_descriptor_$ref_fevh6z() {
    return constructCallableReference(function (p0) {
      return p0.do();
    }, 1, 0, 2);
  }
  function EnumSerializer(serialName, values) {
    this.ix_1 = values;
    this.jx_1 = null;
    this.kx_1 = lazy_0(EnumSerializer$EnumSerializer$descriptor$delegate$lambda(this, serialName));
  }
  protoOf(EnumSerializer).do = function () {
    var tmp0 = this.kx_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('descriptor', 1, tmp, EnumSerializer$EnumSerializer$_get_descriptor_$ref_fevh6z(), null);
    return tmp0.n1();
  };
  protoOf(EnumSerializer).yx = function (encoder, value) {
    var index = indexOf(this.ix_1, value);
    if (index === -1) {
      throw SerializationException$SerializationException_init_$Create$_0(toString(value) + ' is not a valid enum ' + this.do().lp() + ', ' + ('must be one of ' + contentToString(this.ix_1)));
    }
    encoder.ks(this.do(), index);
  };
  protoOf(EnumSerializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.yx(encoder, tmp instanceof Enum ? tmp : THROW_CCE());
  };
  protoOf(EnumSerializer).fo = function (decoder) {
    var index = decoder.br(this.do());
    if (!(0 <= index ? index <= (this.ix_1.length - 1 | 0) : false)) {
      throw SerializationException$SerializationException_init_$Create$_0('' + index + ' is not among valid ' + this.do().lp() + ' enum values, ' + ('values size is ' + this.ix_1.length));
    }
    return this.ix_1[index];
  };
  protoOf(EnumSerializer).toString = function () {
    return 'kotlinx.serialization.internal.EnumSerializer<' + this.do().lp() + '>';
  };
  function EnumDescriptor$_get_elementDescriptors__n9a689($this) {
    var tmp0 = $this.my_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('elementDescriptors', 1, tmp, EnumDescriptor$EnumDescriptor$_get_elementDescriptors_$ref_e7ynua(), null);
    return tmp0.n1();
  }
  function EnumDescriptor$EnumDescriptor$elementDescriptors$delegate$lambda($elementsCount, $name, this$0) {
    return function () {
      var tmp = 0;
      var tmp_0 = $elementsCount;
      // Inline function 'kotlin.arrayOfNulls' call
      var tmp_1 = Array(tmp_0);
      while (tmp < tmp_0) {
        var tmp_2 = tmp;
        tmp_1[tmp_2] = buildSerialDescriptor($name + '.' + this$0.qp(tmp_2), StructureKind$OBJECT$getInstance(), []);
        tmp = tmp + 1 | 0;
      }
      return tmp_1;
    };
  }
  function EnumDescriptor$EnumDescriptor$_get_elementDescriptors_$ref_e7ynua() {
    return constructCallableReference(function (p0) {
      return EnumDescriptor$_get_elementDescriptors__n9a689(p0);
    }, 1, 0, 3);
  }
  function EnumDescriptor(name, elementsCount) {
    PluginGeneratedSerialDescriptor.call(this, name, VOID, elementsCount);
    this.ly_1 = SerialKind$ENUM$getInstance();
    this.my_1 = lazy_0(EnumDescriptor$EnumDescriptor$elementDescriptors$delegate$lambda(elementsCount, name, this));
  }
  protoOf(EnumDescriptor).mp = function () {
    return this.ly_1;
  };
  protoOf(EnumDescriptor).tp = function (index) {
    return getChecked(EnumDescriptor$_get_elementDescriptors__n9a689(this), index);
  };
  protoOf(EnumDescriptor).equals = function (other) {
    if (this === other)
      return true;
    if (other == null)
      return false;
    if (!isInterface(other, SerialDescriptor))
      return false;
    if (!(other.mp() === SerialKind$ENUM$getInstance()))
      return false;
    if (!(this.lp() === other.lp()))
      return false;
    if (!equals(cachedSerialNames(this), cachedSerialNames(other)))
      return false;
    return true;
  };
  protoOf(EnumDescriptor).toString = function () {
    return joinToString(get_elementNames(this), ', ', this.lp() + '(', ')');
  };
  protoOf(EnumDescriptor).hashCode = function () {
    var result = getStringHashCode(this.lp());
    // Inline function 'kotlinx.serialization.internal.elementsHashCodeBy' call
    // Inline function 'kotlin.collections.fold' call
    var accumulator = 1;
    var _iterator__ex2g4s = get_elementNames(this).t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      var hash = accumulator;
      // Inline function 'kotlin.hashCode' call
      var tmp1_elvis_lhs = element == null ? null : hashCode(element);
      accumulator = imul(31, hash) + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
    }
    var elementsHashCode = accumulator;
    result = imul(31, result) + elementsHashCode | 0;
    return result;
  };
  function InlinePrimitiveDescriptor(name, primitiveSerializer) {
    return new InlineClassDescriptor(name, new InlinePrimitiveDescriptor$1(primitiveSerializer));
  }
  function InlineClassDescriptor(name, generatedSerializer) {
    PluginGeneratedSerialDescriptor.call(this, name, generatedSerializer, 1);
    this.bz_1 = true;
  }
  protoOf(InlineClassDescriptor).np = function () {
    return this.bz_1;
  };
  protoOf(InlineClassDescriptor).hashCode = function () {
    return imul(protoOf(PluginGeneratedSerialDescriptor).hashCode.call(this), 31);
  };
  protoOf(InlineClassDescriptor).equals = function (other) {
    var tmp$ret$0;
    $l$block_5: {
      // Inline function 'kotlinx.serialization.internal.equalsImpl' call
      if (this === other) {
        tmp$ret$0 = true;
        break $l$block_5;
      }
      if (!(other instanceof InlineClassDescriptor)) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.lp() === other.lp())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(other.bz_1 && contentEquals(this.ny(), other.ny()))) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.op() === other.op())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      var inductionVariable = 0;
      var last = this.op();
      if (inductionVariable < last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (!(this.tp(index).lp() === other.tp(index).lp())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
          if (!equals(this.tp(index).mp(), other.tp(index).mp())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
        }
         while (inductionVariable < last);
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  function InlinePrimitiveDescriptor$1($primitiveSerializer) {
    this.cz_1 = $primitiveSerializer;
  }
  protoOf(InlinePrimitiveDescriptor$1).dz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [this.cz_1];
  };
  protoOf(InlinePrimitiveDescriptor$1).do = function () {
    // Inline function 'kotlin.error' call
    var message = 'unsupported';
    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
  };
  protoOf(InlinePrimitiveDescriptor$1).eo = function (encoder, value) {
    // Inline function 'kotlin.error' call
    var message = 'unsupported';
    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
  };
  protoOf(InlinePrimitiveDescriptor$1).fo = function (decoder) {
    // Inline function 'kotlin.error' call
    var message = 'unsupported';
    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
  };
  function missingFieldExceptionWithNewMessage(exception, message) {
    return exception.yo(message);
  }
  function jsonCachedSerialNames(_this__u8e3s4) {
    return cachedSerialNames(_this__u8e3s4);
  }
  var NoOpEncoder$instance;
  function NoOpEncoder$getInstance() {
    if (NoOpEncoder$instance == null)
      new NoOpEncoder();
    return NoOpEncoder$instance;
  }
  function NoOpEncoder() {
    NoOpEncoder$instance = this;
    AbstractEncoder.call(this);
    this.fz_1 = EmptySerializersModule_0();
  }
  protoOf(NoOpEncoder).ur = function () {
    return this.fz_1;
  };
  protoOf(NoOpEncoder).zr = function (value) {
    return Unit$instance;
  };
  protoOf(NoOpEncoder).as = function () {
    return Unit$instance;
  };
  protoOf(NoOpEncoder).bs = function (value) {
    return Unit$instance;
  };
  protoOf(NoOpEncoder).cs = function (value) {
    return Unit$instance;
  };
  protoOf(NoOpEncoder).ds = function (value) {
    return Unit$instance;
  };
  protoOf(NoOpEncoder).es = function (value) {
    return Unit$instance;
  };
  protoOf(NoOpEncoder).fs = function (value) {
    return Unit$instance;
  };
  protoOf(NoOpEncoder).gs = function (value) {
    return Unit$instance;
  };
  protoOf(NoOpEncoder).hs = function (value) {
    return Unit$instance;
  };
  protoOf(NoOpEncoder).is = function (value) {
    return Unit$instance;
  };
  protoOf(NoOpEncoder).js = function (value) {
    return Unit$instance;
  };
  protoOf(NoOpEncoder).ks = function (enumDescriptor, index) {
    return Unit$instance;
  };
  var NothingSerialDescriptor$instance;
  function NothingSerialDescriptor$getInstance() {
    if (NothingSerialDescriptor$instance == null)
      new NothingSerialDescriptor();
    return NothingSerialDescriptor$instance;
  }
  function NothingSerialDescriptor$error($this) {
    throw IllegalStateException$IllegalStateException_init_$Create$('Descriptor for type `kotlin.Nothing` does not have elements');
  }
  function NothingSerialDescriptor() {
    NothingSerialDescriptor$instance = this;
    this.gz_1 = StructureKind$OBJECT$getInstance();
    this.hz_1 = 'kotlin.Nothing';
  }
  protoOf(NothingSerialDescriptor).mp = function () {
    return this.gz_1;
  };
  protoOf(NothingSerialDescriptor).lp = function () {
    return this.hz_1;
  };
  protoOf(NothingSerialDescriptor).op = function () {
    return 0;
  };
  protoOf(NothingSerialDescriptor).qp = function (index) {
    NothingSerialDescriptor$error(this);
  };
  protoOf(NothingSerialDescriptor).rp = function (name) {
    NothingSerialDescriptor$error(this);
  };
  protoOf(NothingSerialDescriptor).up = function (index) {
    NothingSerialDescriptor$error(this);
  };
  protoOf(NothingSerialDescriptor).tp = function (index) {
    NothingSerialDescriptor$error(this);
  };
  protoOf(NothingSerialDescriptor).sp = function (index) {
    NothingSerialDescriptor$error(this);
  };
  protoOf(NothingSerialDescriptor).toString = function () {
    return 'NothingSerialDescriptor';
  };
  protoOf(NothingSerialDescriptor).equals = function (other) {
    return this === other;
  };
  protoOf(NothingSerialDescriptor).hashCode = function () {
    return getStringHashCode(this.hz_1) + imul(31, this.gz_1.hashCode()) | 0;
  };
  function NullableSerializer(serializer) {
    this.iz_1 = serializer;
    this.jz_1 = new SerialDescriptorForNullable(this.iz_1.do());
  }
  protoOf(NullableSerializer).do = function () {
    return this.jz_1;
  };
  protoOf(NullableSerializer).kz = function (encoder, value) {
    if (!(value == null)) {
      encoder.at();
      encoder.xs(this.iz_1, value);
    } else {
      encoder.as();
    }
  };
  protoOf(NullableSerializer).eo = function (encoder, value) {
    return this.kz(encoder, value);
  };
  protoOf(NullableSerializer).fo = function (decoder) {
    return decoder.qq() ? decoder.er(this.iz_1) : decoder.rq();
  };
  protoOf(NullableSerializer).equals = function (other) {
    if (this === other)
      return true;
    if (other == null || !getKClassFromExpression(this).equals(getKClassFromExpression(other)))
      return false;
    if (!(other instanceof NullableSerializer))
      THROW_CCE();
    if (!equals(this.iz_1, other.iz_1))
      return false;
    return true;
  };
  protoOf(NullableSerializer).hashCode = function () {
    return hashCode(this.iz_1);
  };
  function SerialDescriptorForNullable(original) {
    this.fp_1 = original;
    this.gp_1 = this.fp_1.lp() + '?';
    this.hp_1 = cachedSerialNames(this.fp_1);
  }
  protoOf(SerialDescriptorForNullable).lp = function () {
    return this.gp_1;
  };
  protoOf(SerialDescriptorForNullable).oq = function () {
    return this.hp_1;
  };
  protoOf(SerialDescriptorForNullable).ep = function () {
    return true;
  };
  protoOf(SerialDescriptorForNullable).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof SerialDescriptorForNullable))
      return false;
    if (!equals(this.fp_1, other.fp_1))
      return false;
    return true;
  };
  protoOf(SerialDescriptorForNullable).toString = function () {
    return toString(this.fp_1) + '?';
  };
  protoOf(SerialDescriptorForNullable).hashCode = function () {
    return imul(hashCode(this.fp_1), 31);
  };
  protoOf(SerialDescriptorForNullable).mp = function () {
    return this.fp_1.mp();
  };
  protoOf(SerialDescriptorForNullable).np = function () {
    return this.fp_1.np();
  };
  protoOf(SerialDescriptorForNullable).op = function () {
    return this.fp_1.op();
  };
  protoOf(SerialDescriptorForNullable).pp = function () {
    return this.fp_1.pp();
  };
  protoOf(SerialDescriptorForNullable).qp = function (index) {
    return this.fp_1.qp(index);
  };
  protoOf(SerialDescriptorForNullable).rp = function (name) {
    return this.fp_1.rp(name);
  };
  protoOf(SerialDescriptorForNullable).sp = function (index) {
    return this.fp_1.sp(index);
  };
  protoOf(SerialDescriptorForNullable).tp = function (index) {
    return this.fp_1.tp(index);
  };
  protoOf(SerialDescriptorForNullable).up = function (index) {
    return this.fp_1.up(index);
  };
  function ObjectSerializer$ObjectSerializer$descriptor$delegate$lambda$lambda(this$0) {
    return function ($this$buildSerialDescriptor) {
      $this$buildSerialDescriptor.lo_1 = this$0.mz_1;
      return Unit$instance;
    };
  }
  function ObjectSerializer$ObjectSerializer$descriptor$delegate$lambda($serialName, this$0) {
    return function () {
      var tmp = StructureKind$OBJECT$getInstance();
      return buildSerialDescriptor($serialName, tmp, [], ObjectSerializer$ObjectSerializer$descriptor$delegate$lambda$lambda(this$0));
    };
  }
  function ObjectSerializer$ObjectSerializer$_get_descriptor_$ref_cec957() {
    return constructCallableReference(function (p0) {
      return p0.do();
    }, 1, 0, 4);
  }
  function ObjectSerializer(serialName, objectInstance) {
    this.lz_1 = objectInstance;
    this.mz_1 = emptyList();
    var tmp = LazyThreadSafetyMode$PUBLICATION$getInstance();
    this.nz_1 = lazy(tmp, ObjectSerializer$ObjectSerializer$descriptor$delegate$lambda(serialName, this));
  }
  protoOf(ObjectSerializer).do = function () {
    var tmp0 = this.nz_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('descriptor', 1, tmp, ObjectSerializer$ObjectSerializer$_get_descriptor_$ref_cec957(), null);
    return tmp0.n1();
  };
  protoOf(ObjectSerializer).vo = function (encoder, value) {
    encoder.fr(this.do()).gr(this.do());
  };
  protoOf(ObjectSerializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.vo(encoder, tmp);
  };
  protoOf(ObjectSerializer).fo = function (decoder) {
    // Inline function 'kotlinx.serialization.encoding.decodeStructure' call
    var descriptor = this.do();
    var composite = decoder.fr(descriptor);
    var tmp$ret$1;
    $l$block_0: {
      if (composite.vr()) {
        tmp$ret$1 = Unit$instance;
        break $l$block_0;
      }
      var index = composite.wr(this.do());
      if (index === -1) {
        tmp$ret$1 = Unit$instance;
        break $l$block_0;
      } else
        throw SerializationException$SerializationException_init_$Create$_0('Unexpected index ' + index);
    }
    var result = tmp$ret$1;
    composite.gr(descriptor);
    return this.lz_1;
  };
  function get_EMPTY_DESCRIPTOR_ARRAY() {
    _init_properties_Platform_common_kt__3qzecs();
    return EMPTY_DESCRIPTOR_ARRAY;
  }
  var EMPTY_DESCRIPTOR_ARRAY;
  function kclass(_this__u8e3s4) {
    _init_properties_Platform_common_kt__3qzecs();
    var t = _this__u8e3s4.j();
    var tmp;
    if (!(t == null) && isInterface(t, KClass)) {
      tmp = t;
    } else {
      if (!(t == null) && isInterface(t, KTypeParameter)) {
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Captured type parameter ' + toString(t) + ' from generic non-reified function. ' + ('Such functionality cannot be supported because ' + toString(t) + ' is erased, either specify serializer explicitly or make ') + ('calling function inline with reified ' + toString(t) + '.'));
      } else {
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Only KClass supported as classifier, got ' + toString_0(t));
      }
    }
    var tmp_0 = tmp;
    return isInterface(tmp_0, KClass) ? tmp_0 : THROW_CCE();
  }
  function typeOrThrow(_this__u8e3s4) {
    _init_properties_Platform_common_kt__3qzecs();
    var tmp0 = _this__u8e3s4.ui_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.requireNotNull' call
      if (tmp0 == null) {
        var message = 'Star projections in type arguments are not allowed, but had ' + toString_0(_this__u8e3s4.ui_1);
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
      } else {
        tmp$ret$0 = tmp0;
        break $l$block;
      }
    }
    return tmp$ret$0;
  }
  function compactArray(_this__u8e3s4) {
    _init_properties_Platform_common_kt__3qzecs();
    // Inline function 'kotlin.takeUnless' call
    var tmp;
    // Inline function 'kotlin.collections.isNullOrEmpty' call
    if (!(_this__u8e3s4 == null || _this__u8e3s4.r())) {
      tmp = _this__u8e3s4;
    } else {
      tmp = null;
    }
    var tmp0_safe_receiver = tmp;
    var tmp_0;
    if (tmp0_safe_receiver == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.collections.toTypedArray' call
      tmp_0 = copyToArray(tmp0_safe_receiver);
    }
    var tmp1_elvis_lhs = tmp_0;
    return tmp1_elvis_lhs == null ? get_EMPTY_DESCRIPTOR_ARRAY() : tmp1_elvis_lhs;
  }
  function cachedSerialNames(_this__u8e3s4) {
    _init_properties_Platform_common_kt__3qzecs();
    if (isInterface(_this__u8e3s4, CachedNames))
      return _this__u8e3s4.oq();
    var result = HashSet$HashSet_init_$Create$_1(_this__u8e3s4.op());
    var inductionVariable = 0;
    var last = _this__u8e3s4.op();
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.collections.plusAssign' call
        var element = _this__u8e3s4.qp(i);
        result.c1(element);
      }
       while (inductionVariable < last);
    return result;
  }
  function notRegisteredMessage(_this__u8e3s4) {
    _init_properties_Platform_common_kt__3qzecs();
    var tmp0_elvis_lhs = _this__u8e3s4.o();
    return notRegisteredMessage_0(tmp0_elvis_lhs == null ? '<local class name not available>' : tmp0_elvis_lhs);
  }
  function notRegisteredMessage_0(className) {
    _init_properties_Platform_common_kt__3qzecs();
    return "Serializer for class '" + className + "' is not found.\n" + "Please ensure that class is marked as '@Serializable' and that the serialization compiler plugin is applied.\n";
  }
  var properties_initialized_Platform_common_kt_i7q4ty;
  function _init_properties_Platform_common_kt__3qzecs() {
    var state = properties_initialized_Platform_common_kt_i7q4ty;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_Platform_common_kt_i7q4ty = 0;
    try {
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      EMPTY_DESCRIPTOR_ARRAY = [];
    } catch ($p) {
      var reason = $p;
      properties_initialized_Platform_common_kt_i7q4ty = 2;
      staticInitializationFailure(reason);
    }
  }
  function throwMissingFieldException(seen, goldenMask, descriptor) {
    // Inline function 'kotlin.collections.mutableListOf' call
    var missingFields = ArrayList$ArrayList_init_$Create$_0();
    var missingFieldsBits = goldenMask & ~seen;
    var inductionVariable = 0;
    if (inductionVariable < 32)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!((missingFieldsBits & 1) === 0)) {
          // Inline function 'kotlin.collections.plusAssign' call
          var element = descriptor.qp(i);
          missingFields.c1(element);
        }
        missingFieldsBits = missingFieldsBits >>> 1 | 0;
      }
       while (inductionVariable < 32);
    throw MissingFieldException$MissingFieldException_init_$Create$(missingFields, descriptor.lp());
  }
  function PluginGeneratedSerialDescriptor$_get_childSerializers__8wfmej($this) {
    var tmp0 = $this.ux_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('childSerializers', 1, tmp, PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$_get_childSerializers_$ref_m4ubb5(), null);
    return tmp0.n1();
  }
  function PluginGeneratedSerialDescriptor$_get__hashCode__tss0oe($this) {
    var tmp0 = $this.wx_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('_hashCode', 1, tmp, PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$_get__hashCode_$ref_v4hu2k(), null);
    return tmp0.n1();
  }
  function PluginGeneratedSerialDescriptor$buildIndices($this) {
    var indices = HashMap$HashMap_init_$Create$();
    var inductionVariable = 0;
    var last = $this.px_1.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.collections.set' call
        var key = $this.px_1[i];
        indices.v2(key, i);
      }
       while (inductionVariable <= last);
    return indices;
  }
  function PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$childSerializers$delegate$lambda(this$0) {
    return function () {
      var tmp0_safe_receiver = this$0.mx_1;
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.dz();
      return tmp1_elvis_lhs == null ? get_EMPTY_SERIALIZER_ARRAY() : tmp1_elvis_lhs;
    };
  }
  function PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$_get_childSerializers_$ref_m4ubb5() {
    return constructCallableReference(function (p0) {
      return PluginGeneratedSerialDescriptor$_get_childSerializers__8wfmej(p0);
    }, 1, 0, 5);
  }
  function PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$typeParameterDescriptors$delegate$lambda(this$0) {
    return function () {
      var tmp0_safe_receiver = this$0.mx_1;
      var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.ez();
      var tmp;
      if (tmp1_safe_receiver == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.collections.map' call
        // Inline function 'kotlin.collections.mapTo' call
        var destination = ArrayList$ArrayList_init_$Create$(tmp1_safe_receiver.length);
        var inductionVariable = 0;
        var last = tmp1_safe_receiver.length;
        while (inductionVariable < last) {
          var item = tmp1_safe_receiver[inductionVariable];
          inductionVariable = inductionVariable + 1 | 0;
          var tmp$ret$2 = item.do();
          destination.c1(tmp$ret$2);
        }
        tmp = destination;
      }
      return compactArray(tmp);
    };
  }
  function PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$_get_typeParameterDescriptors_$ref_ocgqmn() {
    return constructCallableReference(function (p0) {
      return p0.ny();
    }, 1, 0, 6);
  }
  function PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$_hashCode$delegate$lambda(this$0) {
    return function () {
      return hashCodeImpl(this$0, this$0.ny());
    };
  }
  function PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$_get__hashCode_$ref_v4hu2k() {
    return constructCallableReference(function (p0) {
      return PluginGeneratedSerialDescriptor$_get__hashCode__tss0oe(p0);
    }, 1, 0, 7);
  }
  function PluginGeneratedSerialDescriptor(serialName, generatedSerializer, elementsCount) {
    generatedSerializer = generatedSerializer === VOID ? null : generatedSerializer;
    this.lx_1 = serialName;
    this.mx_1 = generatedSerializer;
    this.nx_1 = elementsCount;
    this.ox_1 = -1;
    var tmp = 0;
    var tmp_0 = this.nx_1;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_1 = Array(tmp_0);
    while (tmp < tmp_0) {
      tmp_1[tmp] = '[UNINITIALIZED]';
      tmp = tmp + 1 | 0;
    }
    this.px_1 = tmp_1;
    // Inline function 'kotlin.arrayOfNulls' call
    var size = this.nx_1;
    this.qx_1 = Array(size);
    this.rx_1 = null;
    this.sx_1 = booleanArray(this.nx_1);
    this.tx_1 = emptyMap();
    var tmp_2 = LazyThreadSafetyMode$PUBLICATION$getInstance();
    this.ux_1 = lazy(tmp_2, PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$childSerializers$delegate$lambda(this));
    var tmp_3 = LazyThreadSafetyMode$PUBLICATION$getInstance();
    this.vx_1 = lazy(tmp_3, PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$typeParameterDescriptors$delegate$lambda(this));
    var tmp_4 = LazyThreadSafetyMode$PUBLICATION$getInstance();
    this.wx_1 = lazy(tmp_4, PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$_hashCode$delegate$lambda(this));
  }
  protoOf(PluginGeneratedSerialDescriptor).lp = function () {
    return this.lx_1;
  };
  protoOf(PluginGeneratedSerialDescriptor).op = function () {
    return this.nx_1;
  };
  protoOf(PluginGeneratedSerialDescriptor).mp = function () {
    return StructureKind$CLASS$getInstance();
  };
  protoOf(PluginGeneratedSerialDescriptor).pp = function () {
    var tmp0_elvis_lhs = this.rx_1;
    return tmp0_elvis_lhs == null ? emptyList() : tmp0_elvis_lhs;
  };
  protoOf(PluginGeneratedSerialDescriptor).oq = function () {
    return this.tx_1.o2();
  };
  protoOf(PluginGeneratedSerialDescriptor).ny = function () {
    var tmp0 = this.vx_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('typeParameterDescriptors', 1, tmp, PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$_get_typeParameterDescriptors_$ref_ocgqmn(), null);
    return tmp0.n1();
  };
  protoOf(PluginGeneratedSerialDescriptor).oy = function (name, isOptional) {
    this.ox_1 = this.ox_1 + 1 | 0;
    this.px_1[this.ox_1] = name;
    this.sx_1[this.ox_1] = isOptional;
    this.qx_1[this.ox_1] = null;
    if (this.ox_1 === (this.nx_1 - 1 | 0)) {
      this.tx_1 = PluginGeneratedSerialDescriptor$buildIndices(this);
    }
  };
  protoOf(PluginGeneratedSerialDescriptor).xx = function (name, isOptional, $super) {
    isOptional = isOptional === VOID ? false : isOptional;
    var tmp;
    if ($super === VOID) {
      this.oy(name, isOptional);
      tmp = Unit$instance;
    } else {
      tmp = $super.oy.call(this, name, isOptional);
    }
    return tmp;
  };
  protoOf(PluginGeneratedSerialDescriptor).tp = function (index) {
    return getChecked(PluginGeneratedSerialDescriptor$_get_childSerializers__8wfmej(this), index).do();
  };
  protoOf(PluginGeneratedSerialDescriptor).up = function (index) {
    return getChecked_0(this.sx_1, index);
  };
  protoOf(PluginGeneratedSerialDescriptor).sp = function (index) {
    var tmp0_elvis_lhs = getChecked(this.qx_1, index);
    return tmp0_elvis_lhs == null ? emptyList() : tmp0_elvis_lhs;
  };
  protoOf(PluginGeneratedSerialDescriptor).qp = function (index) {
    return getChecked(this.px_1, index);
  };
  protoOf(PluginGeneratedSerialDescriptor).rp = function (name) {
    var tmp0_elvis_lhs = this.tx_1.n2(name);
    return tmp0_elvis_lhs == null ? -3 : tmp0_elvis_lhs;
  };
  protoOf(PluginGeneratedSerialDescriptor).equals = function (other) {
    var tmp$ret$0;
    $l$block_5: {
      // Inline function 'kotlinx.serialization.internal.equalsImpl' call
      if (this === other) {
        tmp$ret$0 = true;
        break $l$block_5;
      }
      if (!(other instanceof PluginGeneratedSerialDescriptor)) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.lp() === other.lp())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!contentEquals(this.ny(), other.ny())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.op() === other.op())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      var inductionVariable = 0;
      var last = this.op();
      if (inductionVariable < last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (!(this.tp(index).lp() === other.tp(index).lp())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
          if (!equals(this.tp(index).mp(), other.tp(index).mp())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
        }
         while (inductionVariable < last);
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(PluginGeneratedSerialDescriptor).hashCode = function () {
    return PluginGeneratedSerialDescriptor$_get__hashCode__tss0oe(this);
  };
  protoOf(PluginGeneratedSerialDescriptor).toString = function () {
    return toStringImpl(this);
  };
  function hashCodeImpl(_this__u8e3s4, typeParams) {
    var result = getStringHashCode(_this__u8e3s4.lp());
    result = imul(31, result) + contentHashCode(typeParams) | 0;
    var elementDescriptors = get_elementDescriptors(_this__u8e3s4);
    // Inline function 'kotlinx.serialization.internal.elementsHashCodeBy' call
    // Inline function 'kotlin.collections.fold' call
    var accumulator = 1;
    var _iterator__ex2g4s = elementDescriptors.t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      var hash = accumulator;
      var tmp = imul(31, hash);
      // Inline function 'kotlin.hashCode' call
      var tmp0_safe_receiver = element.lp();
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode(tmp0_safe_receiver);
      accumulator = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
    }
    var namesHash = accumulator;
    // Inline function 'kotlinx.serialization.internal.elementsHashCodeBy' call
    // Inline function 'kotlin.collections.fold' call
    var accumulator_0 = 1;
    var _iterator__ex2g4s_0 = elementDescriptors.t();
    while (_iterator__ex2g4s_0.u()) {
      var element_0 = _iterator__ex2g4s_0.v();
      var hash_0 = accumulator_0;
      var tmp_0 = imul(31, hash_0);
      // Inline function 'kotlin.hashCode' call
      var tmp0_safe_receiver_0 = element_0.mp();
      var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode(tmp0_safe_receiver_0);
      accumulator_0 = tmp_0 + (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0) | 0;
    }
    var kindHash = accumulator_0;
    result = imul(31, result) + namesHash | 0;
    result = imul(31, result) + kindHash | 0;
    return result;
  }
  function toStringImpl(_this__u8e3s4) {
    var tmp = until(0, _this__u8e3s4.op());
    var tmp_0 = _this__u8e3s4.lp() + '(';
    return joinToString(tmp, ', ', tmp_0, ')', VOID, VOID, toStringImpl$lambda(_this__u8e3s4));
  }
  function toStringImpl$lambda($this_toStringImpl) {
    return function (i) {
      return $this_toStringImpl.qp(i) + ': ' + $this_toStringImpl.tp(i).lp();
    };
  }
  function get_EMPTY_SERIALIZER_ARRAY() {
    _init_properties_PluginHelperInterfaces_kt__xgvzfp();
    return EMPTY_SERIALIZER_ARRAY;
  }
  var EMPTY_SERIALIZER_ARRAY;
  function GeneratedSerializer() {
  }
  function SerializerFactory() {
  }
  var properties_initialized_PluginHelperInterfaces_kt_ap8in1;
  function _init_properties_PluginHelperInterfaces_kt__xgvzfp() {
    var state = properties_initialized_PluginHelperInterfaces_kt_ap8in1;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_PluginHelperInterfaces_kt_ap8in1 = 0;
    try {
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      EMPTY_SERIALIZER_ARRAY = [];
    } catch ($p) {
      var reason = $p;
      properties_initialized_PluginHelperInterfaces_kt_ap8in1 = 2;
      staticInitializationFailure(reason);
    }
  }
  var CharArraySerializer$instance;
  function CharArraySerializer$getInstance() {
    if (CharArraySerializer$instance == null)
      new CharArraySerializer_0();
    return CharArraySerializer$instance;
  }
  function CharArraySerializer_0() {
    CharArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_9(Char$Companion$getInstance()));
  }
  protoOf(CharArraySerializer_0).rz = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(CharArraySerializer_0).ju = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.rz(isCharArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(CharArraySerializer_0).sz = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === _this__u8e3s4.length)
      return CharArrayBuilder$CharArrayBuilder_init_$Create$(_this__u8e3s4);
    return new CharArrayBuilder(copyOf(_this__u8e3s4, expectedSize), _this__u8e3s4.length);
  };
  protoOf(CharArraySerializer_0).su = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.sz(isCharArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(CharArraySerializer_0).vw = function (size) {
    return CharArrayBuilder$CharArrayBuilder_init_$Create$_0(size);
  };
  protoOf(CharArraySerializer_0).uw = function () {
    return CharArrayBuilder$CharArrayBuilder_init_$Create$_1();
  };
  protoOf(CharArraySerializer_0).tz = function (decoder, index, builder, checkIndex) {
    builder.wz(decoder.or(this.nw_1, index));
  };
  protoOf(CharArraySerializer_0).yu = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.tz(decoder, index, tmp instanceof CharArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(CharArraySerializer_0).ww = function (decoder, index, builder, checkIndex) {
    return this.tz(decoder, index, builder instanceof CharArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(CharArraySerializer_0).xz = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.ts(this.nw_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(CharArraySerializer_0).xw = function (encoder, content, size) {
    var tmp = ensureNotNull(content);
    return this.xz(encoder, isCharArray(tmp) ? tmp : THROW_CCE(), size);
  };
  var DoubleArraySerializer$instance;
  function DoubleArraySerializer$getInstance() {
    if (DoubleArraySerializer$instance == null)
      new DoubleArraySerializer_0();
    return DoubleArraySerializer$instance;
  }
  function DoubleArraySerializer_0() {
    DoubleArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_10(DoubleCompanionObject$instance));
  }
  protoOf(DoubleArraySerializer_0).a10 = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(DoubleArraySerializer_0).ju = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.a10(isDoubleArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(DoubleArraySerializer_0).b10 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === _this__u8e3s4.length)
      return DoubleArrayBuilder$DoubleArrayBuilder_init_$Create$(_this__u8e3s4);
    return new DoubleArrayBuilder(copyOf_0(_this__u8e3s4, expectedSize), _this__u8e3s4.length);
  };
  protoOf(DoubleArraySerializer_0).su = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.b10(isDoubleArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(DoubleArraySerializer_0).vw = function (size) {
    return DoubleArrayBuilder$DoubleArrayBuilder_init_$Create$_0(size);
  };
  protoOf(DoubleArraySerializer_0).uw = function () {
    return DoubleArrayBuilder$DoubleArrayBuilder_init_$Create$_1();
  };
  protoOf(DoubleArraySerializer_0).c10 = function (decoder, index, builder, checkIndex) {
    builder.f10(decoder.nr(this.nw_1, index));
  };
  protoOf(DoubleArraySerializer_0).yu = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.c10(decoder, index, tmp instanceof DoubleArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(DoubleArraySerializer_0).ww = function (decoder, index, builder, checkIndex) {
    return this.c10(decoder, index, builder instanceof DoubleArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(DoubleArraySerializer_0).g10 = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.ss(this.nw_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(DoubleArraySerializer_0).xw = function (encoder, content, size) {
    var tmp = ensureNotNull(content);
    return this.g10(encoder, isDoubleArray(tmp) ? tmp : THROW_CCE(), size);
  };
  var FloatArraySerializer$instance;
  function FloatArraySerializer$getInstance() {
    if (FloatArraySerializer$instance == null)
      new FloatArraySerializer_0();
    return FloatArraySerializer$instance;
  }
  function FloatArraySerializer_0() {
    FloatArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_11(FloatCompanionObject$instance));
  }
  protoOf(FloatArraySerializer_0).j10 = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(FloatArraySerializer_0).ju = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.j10(isFloatArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(FloatArraySerializer_0).k10 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === _this__u8e3s4.length)
      return FloatArrayBuilder$FloatArrayBuilder_init_$Create$(_this__u8e3s4);
    return new FloatArrayBuilder(copyOf_1(_this__u8e3s4, expectedSize), _this__u8e3s4.length);
  };
  protoOf(FloatArraySerializer_0).su = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.k10(isFloatArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(FloatArraySerializer_0).vw = function (size) {
    return FloatArrayBuilder$FloatArrayBuilder_init_$Create$_0(size);
  };
  protoOf(FloatArraySerializer_0).uw = function () {
    return FloatArrayBuilder$FloatArrayBuilder_init_$Create$_1();
  };
  protoOf(FloatArraySerializer_0).l10 = function (decoder, index, builder, checkIndex) {
    builder.o10(decoder.mr(this.nw_1, index));
  };
  protoOf(FloatArraySerializer_0).yu = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.l10(decoder, index, tmp instanceof FloatArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(FloatArraySerializer_0).ww = function (decoder, index, builder, checkIndex) {
    return this.l10(decoder, index, builder instanceof FloatArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(FloatArraySerializer_0).p10 = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.rs(this.nw_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(FloatArraySerializer_0).xw = function (encoder, content, size) {
    var tmp = ensureNotNull(content);
    return this.p10(encoder, isFloatArray(tmp) ? tmp : THROW_CCE(), size);
  };
  var LongArraySerializer$instance;
  function LongArraySerializer$getInstance() {
    if (LongArraySerializer$instance == null)
      new LongArraySerializer_0();
    return LongArraySerializer$instance;
  }
  function LongArraySerializer_0() {
    LongArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_5(Long$Companion$instance));
  }
  protoOf(LongArraySerializer_0).s10 = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(LongArraySerializer_0).ju = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.s10(isLongArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(LongArraySerializer_0).t10 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === _this__u8e3s4.length)
      return LongArrayBuilder$LongArrayBuilder_init_$Create$(_this__u8e3s4);
    return new LongArrayBuilder(copyOf_2(_this__u8e3s4, expectedSize), _this__u8e3s4.length);
  };
  protoOf(LongArraySerializer_0).su = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.t10(isLongArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(LongArraySerializer_0).vw = function (size) {
    return LongArrayBuilder$LongArrayBuilder_init_$Create$_0(size);
  };
  protoOf(LongArraySerializer_0).uw = function () {
    return LongArrayBuilder$LongArrayBuilder_init_$Create$_1();
  };
  protoOf(LongArraySerializer_0).u10 = function (decoder, index, builder, checkIndex) {
    builder.x10(decoder.lr(this.nw_1, index));
  };
  protoOf(LongArraySerializer_0).yu = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.u10(decoder, index, tmp instanceof LongArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(LongArraySerializer_0).ww = function (decoder, index, builder, checkIndex) {
    return this.u10(decoder, index, builder instanceof LongArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(LongArraySerializer_0).y10 = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.qs(this.nw_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(LongArraySerializer_0).xw = function (encoder, content, size) {
    var tmp = ensureNotNull(content);
    return this.y10(encoder, isLongArray(tmp) ? tmp : THROW_CCE(), size);
  };
  var ULongArraySerializer$instance;
  function ULongArraySerializer$getInstance() {
    if (ULongArraySerializer$instance == null)
      new ULongArraySerializer_0();
    return ULongArraySerializer$instance;
  }
  function ULongArraySerializer_0() {
    ULongArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_1(ULong$Companion$getInstance()));
  }
  protoOf(ULongArraySerializer_0).b11 = function (_this__u8e3s4) {
    return ULongArray$__get_size__impl__iuihob(_this__u8e3s4);
  };
  protoOf(ULongArraySerializer_0).ju = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.b11(tmp instanceof ULongArray ? tmp.ne_1 : THROW_CCE());
  };
  protoOf(ULongArraySerializer_0).c11 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === ULongArray$__get_size__impl__iuihob(_this__u8e3s4))
      return ULongArrayBuilder$ULongArrayBuilder_init_$Create$(_this__u8e3s4);
    // Inline function 'kotlin.collections.copyOf' call
    var tmp$ret$0 = ULongArray$__init__impl__fz0jjx(copyOf_2(ULongArray$__get_storage__impl__wn23jt(_this__u8e3s4), expectedSize));
    return new ULongArrayBuilder(tmp$ret$0, ULongArray$__get_size__impl__iuihob(_this__u8e3s4));
  };
  protoOf(ULongArraySerializer_0).su = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.c11(tmp instanceof ULongArray ? tmp.ne_1 : THROW_CCE(), expectedSize);
  };
  protoOf(ULongArraySerializer_0).vw = function (size) {
    return ULongArrayBuilder$ULongArrayBuilder_init_$Create$_0(size);
  };
  protoOf(ULongArraySerializer_0).uw = function () {
    return ULongArrayBuilder$ULongArrayBuilder_init_$Create$_1();
  };
  protoOf(ULongArraySerializer_0).d11 = function (decoder, index, builder, checkIndex) {
    // Inline function 'kotlin.toULong' call
    var this_0 = decoder.qr(this.nw_1, index).wq();
    var tmp$ret$0 = ULong$__init__impl__fjierw(this_0);
    builder.g11(tmp$ret$0);
  };
  protoOf(ULongArraySerializer_0).yu = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.d11(decoder, index, tmp instanceof ULongArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(ULongArraySerializer_0).ww = function (decoder, index, builder, checkIndex) {
    return this.d11(decoder, index, builder instanceof ULongArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(ULongArraySerializer_0).h11 = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = encoder.vs(this.nw_1, i);
        // Inline function 'kotlin.ULong.toLong' call
        var this_0 = ULongArray$get_impl_9mm87h(content, i);
        var tmp$ret$0 = ULong$__get_data__impl__cmi1vp(this_0);
        tmp.fs(tmp$ret$0);
      }
       while (inductionVariable < size);
  };
  protoOf(ULongArraySerializer_0).xw = function (encoder, content, size) {
    var tmp = ensureNotNull(content);
    return this.h11(encoder, tmp instanceof ULongArray ? tmp.ne_1 : THROW_CCE(), size);
  };
  var IntArraySerializer$instance;
  function IntArraySerializer$getInstance() {
    if (IntArraySerializer$instance == null)
      new IntArraySerializer_0();
    return IntArraySerializer$instance;
  }
  function IntArraySerializer_0() {
    IntArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_6(IntCompanionObject$instance));
  }
  protoOf(IntArraySerializer_0).k11 = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(IntArraySerializer_0).ju = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.k11(isIntArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(IntArraySerializer_0).l11 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === _this__u8e3s4.length)
      return IntArrayBuilder$IntArrayBuilder_init_$Create$(_this__u8e3s4);
    return new IntArrayBuilder(copyOf_3(_this__u8e3s4, expectedSize), _this__u8e3s4.length);
  };
  protoOf(IntArraySerializer_0).su = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.l11(isIntArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(IntArraySerializer_0).vw = function (size) {
    return IntArrayBuilder$IntArrayBuilder_init_$Create$_0(size);
  };
  protoOf(IntArraySerializer_0).uw = function () {
    return IntArrayBuilder$IntArrayBuilder_init_$Create$_1();
  };
  protoOf(IntArraySerializer_0).m11 = function (decoder, index, builder, checkIndex) {
    builder.p11(decoder.kr(this.nw_1, index));
  };
  protoOf(IntArraySerializer_0).yu = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.m11(decoder, index, tmp instanceof IntArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(IntArraySerializer_0).ww = function (decoder, index, builder, checkIndex) {
    return this.m11(decoder, index, builder instanceof IntArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(IntArraySerializer_0).q11 = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.ps(this.nw_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(IntArraySerializer_0).xw = function (encoder, content, size) {
    var tmp = ensureNotNull(content);
    return this.q11(encoder, isIntArray(tmp) ? tmp : THROW_CCE(), size);
  };
  var UIntArraySerializer$instance;
  function UIntArraySerializer$getInstance() {
    if (UIntArraySerializer$instance == null)
      new UIntArraySerializer_0();
    return UIntArraySerializer$instance;
  }
  function UIntArraySerializer_0() {
    UIntArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_2(UInt$Companion$getInstance()));
  }
  protoOf(UIntArraySerializer_0).t11 = function (_this__u8e3s4) {
    return UIntArray$__get_size__impl__b1m232(_this__u8e3s4);
  };
  protoOf(UIntArraySerializer_0).ju = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.t11(tmp instanceof UIntArray ? tmp.oe_1 : THROW_CCE());
  };
  protoOf(UIntArraySerializer_0).u11 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === UIntArray$__get_size__impl__b1m232(_this__u8e3s4))
      return UIntArrayBuilder$UIntArrayBuilder_init_$Create$(_this__u8e3s4);
    // Inline function 'kotlin.collections.copyOf' call
    var tmp$ret$0 = UIntArray$__init__impl__z8af7q(copyOf_3(UIntArray$__get_storage__impl__setvsg(_this__u8e3s4), expectedSize));
    return new UIntArrayBuilder(tmp$ret$0, UIntArray$__get_size__impl__b1m232(_this__u8e3s4));
  };
  protoOf(UIntArraySerializer_0).su = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.u11(tmp instanceof UIntArray ? tmp.oe_1 : THROW_CCE(), expectedSize);
  };
  protoOf(UIntArraySerializer_0).vw = function (size) {
    return UIntArrayBuilder$UIntArrayBuilder_init_$Create$_0(size);
  };
  protoOf(UIntArraySerializer_0).uw = function () {
    return UIntArrayBuilder$UIntArrayBuilder_init_$Create$_1();
  };
  protoOf(UIntArraySerializer_0).v11 = function (decoder, index, builder, checkIndex) {
    // Inline function 'kotlin.toUInt' call
    var this_0 = decoder.qr(this.nw_1, index).vq();
    var tmp$ret$0 = UInt$__init__impl__unqkj9(this_0);
    builder.y11(tmp$ret$0);
  };
  protoOf(UIntArraySerializer_0).yu = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.v11(decoder, index, tmp instanceof UIntArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(UIntArraySerializer_0).ww = function (decoder, index, builder, checkIndex) {
    return this.v11(decoder, index, builder instanceof UIntArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(UIntArraySerializer_0).z11 = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = encoder.vs(this.nw_1, i);
        // Inline function 'kotlin.UInt.toInt' call
        var this_0 = UIntArray$get_impl_5hlxjw(content, i);
        var tmp$ret$0 = UInt$__get_data__impl__yvdep0(this_0);
        tmp.es(tmp$ret$0);
      }
       while (inductionVariable < size);
  };
  protoOf(UIntArraySerializer_0).xw = function (encoder, content, size) {
    var tmp = ensureNotNull(content);
    return this.z11(encoder, tmp instanceof UIntArray ? tmp.oe_1 : THROW_CCE(), size);
  };
  var ShortArraySerializer$instance;
  function ShortArraySerializer$getInstance() {
    if (ShortArraySerializer$instance == null)
      new ShortArraySerializer_0();
    return ShortArraySerializer$instance;
  }
  function ShortArraySerializer_0() {
    ShortArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_8(ShortCompanionObject$instance));
  }
  protoOf(ShortArraySerializer_0).c12 = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(ShortArraySerializer_0).ju = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.c12(isShortArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(ShortArraySerializer_0).d12 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === _this__u8e3s4.length)
      return ShortArrayBuilder$ShortArrayBuilder_init_$Create$(_this__u8e3s4);
    return new ShortArrayBuilder(copyOf_4(_this__u8e3s4, expectedSize), _this__u8e3s4.length);
  };
  protoOf(ShortArraySerializer_0).su = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.d12(isShortArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(ShortArraySerializer_0).vw = function (size) {
    return ShortArrayBuilder$ShortArrayBuilder_init_$Create$_0(size);
  };
  protoOf(ShortArraySerializer_0).uw = function () {
    return ShortArrayBuilder$ShortArrayBuilder_init_$Create$_1();
  };
  protoOf(ShortArraySerializer_0).e12 = function (decoder, index, builder, checkIndex) {
    builder.h12(decoder.jr(this.nw_1, index));
  };
  protoOf(ShortArraySerializer_0).yu = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.e12(decoder, index, tmp instanceof ShortArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(ShortArraySerializer_0).ww = function (decoder, index, builder, checkIndex) {
    return this.e12(decoder, index, builder instanceof ShortArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(ShortArraySerializer_0).i12 = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.os(this.nw_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(ShortArraySerializer_0).xw = function (encoder, content, size) {
    var tmp = ensureNotNull(content);
    return this.i12(encoder, isShortArray(tmp) ? tmp : THROW_CCE(), size);
  };
  var UShortArraySerializer$instance;
  function UShortArraySerializer$getInstance() {
    if (UShortArraySerializer$instance == null)
      new UShortArraySerializer_0();
    return UShortArraySerializer$instance;
  }
  function UShortArraySerializer_0() {
    UShortArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_4(UShort$Companion$getInstance()));
  }
  protoOf(UShortArraySerializer_0).l12 = function (_this__u8e3s4) {
    return UShortArray$__get_size__impl__gijssl(_this__u8e3s4);
  };
  protoOf(UShortArraySerializer_0).ju = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.l12(tmp instanceof UShortArray ? tmp.pe_1 : THROW_CCE());
  };
  protoOf(UShortArraySerializer_0).m12 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === UShortArray$__get_size__impl__gijssl(_this__u8e3s4))
      return UShortArrayBuilder$UShortArrayBuilder_init_$Create$(_this__u8e3s4);
    // Inline function 'kotlin.collections.copyOf' call
    var tmp$ret$0 = UShortArray$__init__impl__g8f5o3(copyOf_4(UShortArray$__get_storage__impl__odbr99(_this__u8e3s4), expectedSize));
    return new UShortArrayBuilder(tmp$ret$0, UShortArray$__get_size__impl__gijssl(_this__u8e3s4));
  };
  protoOf(UShortArraySerializer_0).su = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.m12(tmp instanceof UShortArray ? tmp.pe_1 : THROW_CCE(), expectedSize);
  };
  protoOf(UShortArraySerializer_0).vw = function (size) {
    return UShortArrayBuilder$UShortArrayBuilder_init_$Create$_0(size);
  };
  protoOf(UShortArraySerializer_0).uw = function () {
    return UShortArrayBuilder$UShortArrayBuilder_init_$Create$_1();
  };
  protoOf(UShortArraySerializer_0).n12 = function (decoder, index, builder, checkIndex) {
    // Inline function 'kotlin.toUShort' call
    var this_0 = decoder.qr(this.nw_1, index).uq();
    var tmp$ret$0 = UShort$__init__impl__7pn4oy(this_0);
    builder.q12(tmp$ret$0);
  };
  protoOf(UShortArraySerializer_0).yu = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.n12(decoder, index, tmp instanceof UShortArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(UShortArraySerializer_0).ww = function (decoder, index, builder, checkIndex) {
    return this.n12(decoder, index, builder instanceof UShortArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(UShortArraySerializer_0).r12 = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = encoder.vs(this.nw_1, i);
        // Inline function 'kotlin.UShort.toShort' call
        var this_0 = UShortArray$get_impl_hghiaf(content, i);
        var tmp$ret$0 = UShort$__get_data__impl__lsr6bz(this_0);
        tmp.ds(tmp$ret$0);
      }
       while (inductionVariable < size);
  };
  protoOf(UShortArraySerializer_0).xw = function (encoder, content, size) {
    var tmp = ensureNotNull(content);
    return this.r12(encoder, tmp instanceof UShortArray ? tmp.pe_1 : THROW_CCE(), size);
  };
  var ByteArraySerializer$instance;
  function ByteArraySerializer$getInstance() {
    if (ByteArraySerializer$instance == null)
      new ByteArraySerializer_0();
    return ByteArraySerializer$instance;
  }
  function ByteArraySerializer_0() {
    ByteArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_7(ByteCompanionObject$instance));
  }
  protoOf(ByteArraySerializer_0).u12 = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(ByteArraySerializer_0).ju = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.u12(isByteArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(ByteArraySerializer_0).v12 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === _this__u8e3s4.length)
      return ByteArrayBuilder$ByteArrayBuilder_init_$Create$(_this__u8e3s4);
    return new ByteArrayBuilder(copyOf_5(_this__u8e3s4, expectedSize), _this__u8e3s4.length);
  };
  protoOf(ByteArraySerializer_0).su = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.v12(isByteArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(ByteArraySerializer_0).vw = function (size) {
    return ByteArrayBuilder$ByteArrayBuilder_init_$Create$_0(size);
  };
  protoOf(ByteArraySerializer_0).uw = function () {
    return ByteArrayBuilder$ByteArrayBuilder_init_$Create$_1();
  };
  protoOf(ByteArraySerializer_0).w12 = function (decoder, index, builder, checkIndex) {
    builder.z12(decoder.ir(this.nw_1, index));
  };
  protoOf(ByteArraySerializer_0).yu = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.w12(decoder, index, tmp instanceof ByteArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(ByteArraySerializer_0).ww = function (decoder, index, builder, checkIndex) {
    return this.w12(decoder, index, builder instanceof ByteArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(ByteArraySerializer_0).a13 = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.ns(this.nw_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(ByteArraySerializer_0).xw = function (encoder, content, size) {
    var tmp = ensureNotNull(content);
    return this.a13(encoder, isByteArray(tmp) ? tmp : THROW_CCE(), size);
  };
  var UByteArraySerializer$instance;
  function UByteArraySerializer$getInstance() {
    if (UByteArraySerializer$instance == null)
      new UByteArraySerializer_0();
    return UByteArraySerializer$instance;
  }
  function UByteArraySerializer_0() {
    UByteArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_3(UByte$Companion$getInstance()));
  }
  protoOf(UByteArraySerializer_0).d13 = function (_this__u8e3s4) {
    return UByteArray$__get_size__impl__g71o8f(_this__u8e3s4);
  };
  protoOf(UByteArraySerializer_0).ju = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.d13(tmp instanceof UByteArray ? tmp.qe_1 : THROW_CCE());
  };
  protoOf(UByteArraySerializer_0).e13 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === UByteArray$__get_size__impl__g71o8f(_this__u8e3s4))
      return UByteArrayBuilder$UByteArrayBuilder_init_$Create$(_this__u8e3s4);
    // Inline function 'kotlin.collections.copyOf' call
    var tmp$ret$0 = UByteArray$__init__impl__r6hmvd(copyOf_5(UByteArray$__get_storage__impl__n13fgz(_this__u8e3s4), expectedSize));
    return new UByteArrayBuilder(tmp$ret$0, UByteArray$__get_size__impl__g71o8f(_this__u8e3s4));
  };
  protoOf(UByteArraySerializer_0).su = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.e13(tmp instanceof UByteArray ? tmp.qe_1 : THROW_CCE(), expectedSize);
  };
  protoOf(UByteArraySerializer_0).vw = function (size) {
    return UByteArrayBuilder$UByteArrayBuilder_init_$Create$_0(size);
  };
  protoOf(UByteArraySerializer_0).uw = function () {
    return UByteArrayBuilder$UByteArrayBuilder_init_$Create$_1();
  };
  protoOf(UByteArraySerializer_0).f13 = function (decoder, index, builder, checkIndex) {
    // Inline function 'kotlin.toUByte' call
    var this_0 = decoder.qr(this.nw_1, index).tq();
    var tmp$ret$0 = UByte$__init__impl__jlrdug(this_0);
    builder.i13(tmp$ret$0);
  };
  protoOf(UByteArraySerializer_0).yu = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.f13(decoder, index, tmp instanceof UByteArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(UByteArraySerializer_0).ww = function (decoder, index, builder, checkIndex) {
    return this.f13(decoder, index, builder instanceof UByteArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(UByteArraySerializer_0).j13 = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = encoder.vs(this.nw_1, i);
        // Inline function 'kotlin.UByte.toByte' call
        var this_0 = UByteArray$get_impl_5kd94x(content, i);
        var tmp$ret$0 = UByte$__get_data__impl__8eji49(this_0);
        tmp.cs(tmp$ret$0);
      }
       while (inductionVariable < size);
  };
  protoOf(UByteArraySerializer_0).xw = function (encoder, content, size) {
    var tmp = ensureNotNull(content);
    return this.j13(encoder, tmp instanceof UByteArray ? tmp.qe_1 : THROW_CCE(), size);
  };
  var BooleanArraySerializer$instance;
  function BooleanArraySerializer$getInstance() {
    if (BooleanArraySerializer$instance == null)
      new BooleanArraySerializer_0();
    return BooleanArraySerializer$instance;
  }
  function BooleanArraySerializer_0() {
    BooleanArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_12(BooleanCompanionObject$instance));
  }
  protoOf(BooleanArraySerializer_0).m13 = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(BooleanArraySerializer_0).ju = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.m13(isBooleanArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(BooleanArraySerializer_0).n13 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === _this__u8e3s4.length)
      return BooleanArrayBuilder$BooleanArrayBuilder_init_$Create$(_this__u8e3s4);
    return new BooleanArrayBuilder(copyOf_6(_this__u8e3s4, expectedSize), _this__u8e3s4.length);
  };
  protoOf(BooleanArraySerializer_0).su = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.n13(isBooleanArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(BooleanArraySerializer_0).vw = function (size) {
    return BooleanArrayBuilder$BooleanArrayBuilder_init_$Create$_0(size);
  };
  protoOf(BooleanArraySerializer_0).uw = function () {
    return BooleanArrayBuilder$BooleanArrayBuilder_init_$Create$_1();
  };
  protoOf(BooleanArraySerializer_0).o13 = function (decoder, index, builder, checkIndex) {
    builder.r13(decoder.hr(this.nw_1, index));
  };
  protoOf(BooleanArraySerializer_0).yu = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.o13(decoder, index, tmp instanceof BooleanArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(BooleanArraySerializer_0).ww = function (decoder, index, builder, checkIndex) {
    return this.o13(decoder, index, builder instanceof BooleanArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(BooleanArraySerializer_0).s13 = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.ms(this.nw_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(BooleanArraySerializer_0).xw = function (encoder, content, size) {
    var tmp = ensureNotNull(content);
    return this.s13(encoder, isBooleanArray(tmp) ? tmp : THROW_CCE(), size);
  };
  function CharArrayBuilder$CharArrayBuilder_init_$Init$(bufferWithData, $this) {
    CharArrayBuilder.call($this, bufferWithData, bufferWithData.length);
    return $this;
  }
  function CharArrayBuilder$CharArrayBuilder_init_$Create$(bufferWithData) {
    return CharArrayBuilder$CharArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(CharArrayBuilder)));
  }
  function CharArrayBuilder$CharArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    CharArrayBuilder.call($this, charArray(initialCapacity), 0);
    return $this;
  }
  function CharArrayBuilder$CharArrayBuilder_init_$Create$_0(initialCapacity) {
    return CharArrayBuilder$CharArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(CharArrayBuilder)));
  }
  function CharArrayBuilder$CharArrayBuilder_init_$Init$_1($this) {
    CharArrayBuilder.call($this, charArray(10), 0);
    return $this;
  }
  function CharArrayBuilder$CharArrayBuilder_init_$Create$_1() {
    return CharArrayBuilder$CharArrayBuilder_init_$Init$_1(objectCreate(protoOf(CharArrayBuilder)));
  }
  function CharArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.uz_1 = bufferWithData;
    this.vz_1 = initialPosition;
  }
  protoOf(CharArrayBuilder).pw = function () {
    return this.vz_1;
  };
  protoOf(CharArrayBuilder).zw = function (requiredCapacity) {
    if (this.uz_1.length < requiredCapacity)
      this.uz_1 = copyOf(this.uz_1, coerceAtLeast(requiredCapacity, imul(this.uz_1.length, 2)));
  };
  protoOf(CharArrayBuilder).wz = function (c) {
    this.ax();
    var tmp = this.uz_1;
    var _unary__edvuaz = this.vz_1;
    this.vz_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(CharArrayBuilder).rw = function () {
    return copyOf(this.uz_1, this.vz_1);
  };
  function DoubleArrayBuilder$DoubleArrayBuilder_init_$Init$(bufferWithData, $this) {
    DoubleArrayBuilder.call($this, bufferWithData, bufferWithData.length);
    return $this;
  }
  function DoubleArrayBuilder$DoubleArrayBuilder_init_$Create$(bufferWithData) {
    return DoubleArrayBuilder$DoubleArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(DoubleArrayBuilder)));
  }
  function DoubleArrayBuilder$DoubleArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    DoubleArrayBuilder.call($this, new Float64Array(initialCapacity), 0);
    return $this;
  }
  function DoubleArrayBuilder$DoubleArrayBuilder_init_$Create$_0(initialCapacity) {
    return DoubleArrayBuilder$DoubleArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(DoubleArrayBuilder)));
  }
  function DoubleArrayBuilder$DoubleArrayBuilder_init_$Init$_1($this) {
    DoubleArrayBuilder.call($this, new Float64Array(10), 0);
    return $this;
  }
  function DoubleArrayBuilder$DoubleArrayBuilder_init_$Create$_1() {
    return DoubleArrayBuilder$DoubleArrayBuilder_init_$Init$_1(objectCreate(protoOf(DoubleArrayBuilder)));
  }
  function DoubleArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.d10_1 = bufferWithData;
    this.e10_1 = initialPosition;
  }
  protoOf(DoubleArrayBuilder).pw = function () {
    return this.e10_1;
  };
  protoOf(DoubleArrayBuilder).zw = function (requiredCapacity) {
    if (this.d10_1.length < requiredCapacity)
      this.d10_1 = copyOf_0(this.d10_1, coerceAtLeast(requiredCapacity, imul(this.d10_1.length, 2)));
  };
  protoOf(DoubleArrayBuilder).f10 = function (c) {
    this.ax();
    var tmp = this.d10_1;
    var _unary__edvuaz = this.e10_1;
    this.e10_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(DoubleArrayBuilder).rw = function () {
    return copyOf_0(this.d10_1, this.e10_1);
  };
  function FloatArrayBuilder$FloatArrayBuilder_init_$Init$(bufferWithData, $this) {
    FloatArrayBuilder.call($this, bufferWithData, bufferWithData.length);
    return $this;
  }
  function FloatArrayBuilder$FloatArrayBuilder_init_$Create$(bufferWithData) {
    return FloatArrayBuilder$FloatArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(FloatArrayBuilder)));
  }
  function FloatArrayBuilder$FloatArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    FloatArrayBuilder.call($this, new Float32Array(initialCapacity), 0);
    return $this;
  }
  function FloatArrayBuilder$FloatArrayBuilder_init_$Create$_0(initialCapacity) {
    return FloatArrayBuilder$FloatArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(FloatArrayBuilder)));
  }
  function FloatArrayBuilder$FloatArrayBuilder_init_$Init$_1($this) {
    FloatArrayBuilder.call($this, new Float32Array(10), 0);
    return $this;
  }
  function FloatArrayBuilder$FloatArrayBuilder_init_$Create$_1() {
    return FloatArrayBuilder$FloatArrayBuilder_init_$Init$_1(objectCreate(protoOf(FloatArrayBuilder)));
  }
  function FloatArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.m10_1 = bufferWithData;
    this.n10_1 = initialPosition;
  }
  protoOf(FloatArrayBuilder).pw = function () {
    return this.n10_1;
  };
  protoOf(FloatArrayBuilder).zw = function (requiredCapacity) {
    if (this.m10_1.length < requiredCapacity)
      this.m10_1 = copyOf_1(this.m10_1, coerceAtLeast(requiredCapacity, imul(this.m10_1.length, 2)));
  };
  protoOf(FloatArrayBuilder).o10 = function (c) {
    this.ax();
    var tmp = this.m10_1;
    var _unary__edvuaz = this.n10_1;
    this.n10_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(FloatArrayBuilder).rw = function () {
    return copyOf_1(this.m10_1, this.n10_1);
  };
  function LongArrayBuilder$LongArrayBuilder_init_$Init$(bufferWithData, $this) {
    LongArrayBuilder.call($this, bufferWithData, bufferWithData.length);
    return $this;
  }
  function LongArrayBuilder$LongArrayBuilder_init_$Create$(bufferWithData) {
    return LongArrayBuilder$LongArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(LongArrayBuilder)));
  }
  function LongArrayBuilder$LongArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    LongArrayBuilder.call($this, new BigInt64Array(initialCapacity), 0);
    return $this;
  }
  function LongArrayBuilder$LongArrayBuilder_init_$Create$_0(initialCapacity) {
    return LongArrayBuilder$LongArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(LongArrayBuilder)));
  }
  function LongArrayBuilder$LongArrayBuilder_init_$Init$_1($this) {
    LongArrayBuilder.call($this, new BigInt64Array(10), 0);
    return $this;
  }
  function LongArrayBuilder$LongArrayBuilder_init_$Create$_1() {
    return LongArrayBuilder$LongArrayBuilder_init_$Init$_1(objectCreate(protoOf(LongArrayBuilder)));
  }
  function LongArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.v10_1 = bufferWithData;
    this.w10_1 = initialPosition;
  }
  protoOf(LongArrayBuilder).pw = function () {
    return this.w10_1;
  };
  protoOf(LongArrayBuilder).zw = function (requiredCapacity) {
    if (this.v10_1.length < requiredCapacity)
      this.v10_1 = copyOf_2(this.v10_1, coerceAtLeast(requiredCapacity, imul(this.v10_1.length, 2)));
  };
  protoOf(LongArrayBuilder).x10 = function (c) {
    this.ax();
    var tmp = this.v10_1;
    var _unary__edvuaz = this.w10_1;
    this.w10_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(LongArrayBuilder).rw = function () {
    return copyOf_2(this.v10_1, this.w10_1);
  };
  function ULongArrayBuilder$ULongArrayBuilder_init_$Init$(bufferWithData, $this) {
    ULongArrayBuilder.call($this, bufferWithData, ULongArray$__get_size__impl__iuihob(bufferWithData));
    return $this;
  }
  function ULongArrayBuilder$ULongArrayBuilder_init_$Create$(bufferWithData) {
    return ULongArrayBuilder$ULongArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(ULongArrayBuilder)));
  }
  function ULongArrayBuilder$ULongArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    ULongArrayBuilder.call($this, ULongArray$__init__impl__fz0jjx_0(initialCapacity), 0);
    return $this;
  }
  function ULongArrayBuilder$ULongArrayBuilder_init_$Create$_0(initialCapacity) {
    return ULongArrayBuilder$ULongArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(ULongArrayBuilder)));
  }
  function ULongArrayBuilder$ULongArrayBuilder_init_$Init$_1($this) {
    ULongArrayBuilder.call($this, ULongArray$__init__impl__fz0jjx_0(10), 0);
    return $this;
  }
  function ULongArrayBuilder$ULongArrayBuilder_init_$Create$_1() {
    return ULongArrayBuilder$ULongArrayBuilder_init_$Init$_1(objectCreate(protoOf(ULongArrayBuilder)));
  }
  function ULongArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.e11_1 = bufferWithData;
    this.f11_1 = initialPosition;
  }
  protoOf(ULongArrayBuilder).pw = function () {
    return this.f11_1;
  };
  protoOf(ULongArrayBuilder).zw = function (requiredCapacity) {
    if (ULongArray$__get_size__impl__iuihob(this.e11_1) < requiredCapacity) {
      var tmp0 = this.e11_1;
      // Inline function 'kotlin.collections.copyOf' call
      var newSize = coerceAtLeast(requiredCapacity, imul(ULongArray$__get_size__impl__iuihob(this.e11_1), 2));
      this.e11_1 = ULongArray$__init__impl__fz0jjx(copyOf_2(ULongArray$__get_storage__impl__wn23jt(tmp0), newSize));
    }
  };
  protoOf(ULongArrayBuilder).g11 = function (c) {
    this.ax();
    var tmp = this.e11_1;
    var _unary__edvuaz = this.f11_1;
    this.f11_1 = _unary__edvuaz + 1 | 0;
    ULongArray$set_impl_iwotcp(tmp, _unary__edvuaz, c);
  };
  protoOf(ULongArrayBuilder).t13 = function () {
    var tmp0 = this.e11_1;
    // Inline function 'kotlin.collections.copyOf' call
    var newSize = this.f11_1;
    return ULongArray$__init__impl__fz0jjx(copyOf_2(ULongArray$__get_storage__impl__wn23jt(tmp0), newSize));
  };
  protoOf(ULongArrayBuilder).rw = function () {
    return new ULongArray(this.t13());
  };
  function IntArrayBuilder$IntArrayBuilder_init_$Init$(bufferWithData, $this) {
    IntArrayBuilder.call($this, bufferWithData, bufferWithData.length);
    return $this;
  }
  function IntArrayBuilder$IntArrayBuilder_init_$Create$(bufferWithData) {
    return IntArrayBuilder$IntArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(IntArrayBuilder)));
  }
  function IntArrayBuilder$IntArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    IntArrayBuilder.call($this, new Int32Array(initialCapacity), 0);
    return $this;
  }
  function IntArrayBuilder$IntArrayBuilder_init_$Create$_0(initialCapacity) {
    return IntArrayBuilder$IntArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(IntArrayBuilder)));
  }
  function IntArrayBuilder$IntArrayBuilder_init_$Init$_1($this) {
    IntArrayBuilder.call($this, new Int32Array(10), 0);
    return $this;
  }
  function IntArrayBuilder$IntArrayBuilder_init_$Create$_1() {
    return IntArrayBuilder$IntArrayBuilder_init_$Init$_1(objectCreate(protoOf(IntArrayBuilder)));
  }
  function IntArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.n11_1 = bufferWithData;
    this.o11_1 = initialPosition;
  }
  protoOf(IntArrayBuilder).pw = function () {
    return this.o11_1;
  };
  protoOf(IntArrayBuilder).zw = function (requiredCapacity) {
    if (this.n11_1.length < requiredCapacity)
      this.n11_1 = copyOf_3(this.n11_1, coerceAtLeast(requiredCapacity, imul(this.n11_1.length, 2)));
  };
  protoOf(IntArrayBuilder).p11 = function (c) {
    this.ax();
    var tmp = this.n11_1;
    var _unary__edvuaz = this.o11_1;
    this.o11_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(IntArrayBuilder).rw = function () {
    return copyOf_3(this.n11_1, this.o11_1);
  };
  function UIntArrayBuilder$UIntArrayBuilder_init_$Init$(bufferWithData, $this) {
    UIntArrayBuilder.call($this, bufferWithData, UIntArray$__get_size__impl__b1m232(bufferWithData));
    return $this;
  }
  function UIntArrayBuilder$UIntArrayBuilder_init_$Create$(bufferWithData) {
    return UIntArrayBuilder$UIntArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(UIntArrayBuilder)));
  }
  function UIntArrayBuilder$UIntArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    UIntArrayBuilder.call($this, UIntArray$__init__impl__z8af7q_0(initialCapacity), 0);
    return $this;
  }
  function UIntArrayBuilder$UIntArrayBuilder_init_$Create$_0(initialCapacity) {
    return UIntArrayBuilder$UIntArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(UIntArrayBuilder)));
  }
  function UIntArrayBuilder$UIntArrayBuilder_init_$Init$_1($this) {
    UIntArrayBuilder.call($this, UIntArray$__init__impl__z8af7q_0(10), 0);
    return $this;
  }
  function UIntArrayBuilder$UIntArrayBuilder_init_$Create$_1() {
    return UIntArrayBuilder$UIntArrayBuilder_init_$Init$_1(objectCreate(protoOf(UIntArrayBuilder)));
  }
  function UIntArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.w11_1 = bufferWithData;
    this.x11_1 = initialPosition;
  }
  protoOf(UIntArrayBuilder).pw = function () {
    return this.x11_1;
  };
  protoOf(UIntArrayBuilder).zw = function (requiredCapacity) {
    if (UIntArray$__get_size__impl__b1m232(this.w11_1) < requiredCapacity) {
      var tmp0 = this.w11_1;
      // Inline function 'kotlin.collections.copyOf' call
      var newSize = coerceAtLeast(requiredCapacity, imul(UIntArray$__get_size__impl__b1m232(this.w11_1), 2));
      this.w11_1 = UIntArray$__init__impl__z8af7q(copyOf_3(UIntArray$__get_storage__impl__setvsg(tmp0), newSize));
    }
  };
  protoOf(UIntArrayBuilder).y11 = function (c) {
    this.ax();
    var tmp = this.w11_1;
    var _unary__edvuaz = this.x11_1;
    this.x11_1 = _unary__edvuaz + 1 | 0;
    UIntArray$set_impl_3sgnlc(tmp, _unary__edvuaz, c);
  };
  protoOf(UIntArrayBuilder).u13 = function () {
    var tmp0 = this.w11_1;
    // Inline function 'kotlin.collections.copyOf' call
    var newSize = this.x11_1;
    return UIntArray$__init__impl__z8af7q(copyOf_3(UIntArray$__get_storage__impl__setvsg(tmp0), newSize));
  };
  protoOf(UIntArrayBuilder).rw = function () {
    return new UIntArray(this.u13());
  };
  function ShortArrayBuilder$ShortArrayBuilder_init_$Init$(bufferWithData, $this) {
    ShortArrayBuilder.call($this, bufferWithData, bufferWithData.length);
    return $this;
  }
  function ShortArrayBuilder$ShortArrayBuilder_init_$Create$(bufferWithData) {
    return ShortArrayBuilder$ShortArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(ShortArrayBuilder)));
  }
  function ShortArrayBuilder$ShortArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    ShortArrayBuilder.call($this, new Int16Array(initialCapacity), 0);
    return $this;
  }
  function ShortArrayBuilder$ShortArrayBuilder_init_$Create$_0(initialCapacity) {
    return ShortArrayBuilder$ShortArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(ShortArrayBuilder)));
  }
  function ShortArrayBuilder$ShortArrayBuilder_init_$Init$_1($this) {
    ShortArrayBuilder.call($this, new Int16Array(10), 0);
    return $this;
  }
  function ShortArrayBuilder$ShortArrayBuilder_init_$Create$_1() {
    return ShortArrayBuilder$ShortArrayBuilder_init_$Init$_1(objectCreate(protoOf(ShortArrayBuilder)));
  }
  function ShortArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.f12_1 = bufferWithData;
    this.g12_1 = initialPosition;
  }
  protoOf(ShortArrayBuilder).pw = function () {
    return this.g12_1;
  };
  protoOf(ShortArrayBuilder).zw = function (requiredCapacity) {
    if (this.f12_1.length < requiredCapacity)
      this.f12_1 = copyOf_4(this.f12_1, coerceAtLeast(requiredCapacity, imul(this.f12_1.length, 2)));
  };
  protoOf(ShortArrayBuilder).h12 = function (c) {
    this.ax();
    var tmp = this.f12_1;
    var _unary__edvuaz = this.g12_1;
    this.g12_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(ShortArrayBuilder).rw = function () {
    return copyOf_4(this.f12_1, this.g12_1);
  };
  function UShortArrayBuilder$UShortArrayBuilder_init_$Init$(bufferWithData, $this) {
    UShortArrayBuilder.call($this, bufferWithData, UShortArray$__get_size__impl__gijssl(bufferWithData));
    return $this;
  }
  function UShortArrayBuilder$UShortArrayBuilder_init_$Create$(bufferWithData) {
    return UShortArrayBuilder$UShortArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(UShortArrayBuilder)));
  }
  function UShortArrayBuilder$UShortArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    UShortArrayBuilder.call($this, UShortArray$__init__impl__g8f5o3_0(initialCapacity), 0);
    return $this;
  }
  function UShortArrayBuilder$UShortArrayBuilder_init_$Create$_0(initialCapacity) {
    return UShortArrayBuilder$UShortArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(UShortArrayBuilder)));
  }
  function UShortArrayBuilder$UShortArrayBuilder_init_$Init$_1($this) {
    UShortArrayBuilder.call($this, UShortArray$__init__impl__g8f5o3_0(10), 0);
    return $this;
  }
  function UShortArrayBuilder$UShortArrayBuilder_init_$Create$_1() {
    return UShortArrayBuilder$UShortArrayBuilder_init_$Init$_1(objectCreate(protoOf(UShortArrayBuilder)));
  }
  function UShortArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.o12_1 = bufferWithData;
    this.p12_1 = initialPosition;
  }
  protoOf(UShortArrayBuilder).pw = function () {
    return this.p12_1;
  };
  protoOf(UShortArrayBuilder).zw = function (requiredCapacity) {
    if (UShortArray$__get_size__impl__gijssl(this.o12_1) < requiredCapacity) {
      var tmp0 = this.o12_1;
      // Inline function 'kotlin.collections.copyOf' call
      var newSize = coerceAtLeast(requiredCapacity, imul(UShortArray$__get_size__impl__gijssl(this.o12_1), 2));
      this.o12_1 = UShortArray$__init__impl__g8f5o3(copyOf_4(UShortArray$__get_storage__impl__odbr99(tmp0), newSize));
    }
  };
  protoOf(UShortArrayBuilder).q12 = function (c) {
    this.ax();
    var tmp = this.o12_1;
    var _unary__edvuaz = this.p12_1;
    this.p12_1 = _unary__edvuaz + 1 | 0;
    UShortArray$set_impl_qqk3fn(tmp, _unary__edvuaz, c);
  };
  protoOf(UShortArrayBuilder).v13 = function () {
    var tmp0 = this.o12_1;
    // Inline function 'kotlin.collections.copyOf' call
    var newSize = this.p12_1;
    return UShortArray$__init__impl__g8f5o3(copyOf_4(UShortArray$__get_storage__impl__odbr99(tmp0), newSize));
  };
  protoOf(UShortArrayBuilder).rw = function () {
    return new UShortArray(this.v13());
  };
  function ByteArrayBuilder$ByteArrayBuilder_init_$Init$(bufferWithData, $this) {
    ByteArrayBuilder.call($this, bufferWithData, bufferWithData.length);
    return $this;
  }
  function ByteArrayBuilder$ByteArrayBuilder_init_$Create$(bufferWithData) {
    return ByteArrayBuilder$ByteArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(ByteArrayBuilder)));
  }
  function ByteArrayBuilder$ByteArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    ByteArrayBuilder.call($this, new Int8Array(initialCapacity), 0);
    return $this;
  }
  function ByteArrayBuilder$ByteArrayBuilder_init_$Create$_0(initialCapacity) {
    return ByteArrayBuilder$ByteArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(ByteArrayBuilder)));
  }
  function ByteArrayBuilder$ByteArrayBuilder_init_$Init$_1($this) {
    ByteArrayBuilder.call($this, new Int8Array(10), 0);
    return $this;
  }
  function ByteArrayBuilder$ByteArrayBuilder_init_$Create$_1() {
    return ByteArrayBuilder$ByteArrayBuilder_init_$Init$_1(objectCreate(protoOf(ByteArrayBuilder)));
  }
  function ByteArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.x12_1 = bufferWithData;
    this.y12_1 = initialPosition;
  }
  protoOf(ByteArrayBuilder).pw = function () {
    return this.y12_1;
  };
  protoOf(ByteArrayBuilder).zw = function (requiredCapacity) {
    if (this.x12_1.length < requiredCapacity)
      this.x12_1 = copyOf_5(this.x12_1, coerceAtLeast(requiredCapacity, imul(this.x12_1.length, 2)));
  };
  protoOf(ByteArrayBuilder).z12 = function (c) {
    this.ax();
    var tmp = this.x12_1;
    var _unary__edvuaz = this.y12_1;
    this.y12_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(ByteArrayBuilder).rw = function () {
    return copyOf_5(this.x12_1, this.y12_1);
  };
  function UByteArrayBuilder$UByteArrayBuilder_init_$Init$(bufferWithData, $this) {
    UByteArrayBuilder.call($this, bufferWithData, UByteArray$__get_size__impl__g71o8f(bufferWithData));
    return $this;
  }
  function UByteArrayBuilder$UByteArrayBuilder_init_$Create$(bufferWithData) {
    return UByteArrayBuilder$UByteArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(UByteArrayBuilder)));
  }
  function UByteArrayBuilder$UByteArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    UByteArrayBuilder.call($this, UByteArray$__init__impl__r6hmvd_0(initialCapacity), 0);
    return $this;
  }
  function UByteArrayBuilder$UByteArrayBuilder_init_$Create$_0(initialCapacity) {
    return UByteArrayBuilder$UByteArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(UByteArrayBuilder)));
  }
  function UByteArrayBuilder$UByteArrayBuilder_init_$Init$_1($this) {
    UByteArrayBuilder.call($this, UByteArray$__init__impl__r6hmvd_0(10), 0);
    return $this;
  }
  function UByteArrayBuilder$UByteArrayBuilder_init_$Create$_1() {
    return UByteArrayBuilder$UByteArrayBuilder_init_$Init$_1(objectCreate(protoOf(UByteArrayBuilder)));
  }
  function UByteArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.g13_1 = bufferWithData;
    this.h13_1 = initialPosition;
  }
  protoOf(UByteArrayBuilder).pw = function () {
    return this.h13_1;
  };
  protoOf(UByteArrayBuilder).zw = function (requiredCapacity) {
    if (UByteArray$__get_size__impl__g71o8f(this.g13_1) < requiredCapacity) {
      var tmp0 = this.g13_1;
      // Inline function 'kotlin.collections.copyOf' call
      var newSize = coerceAtLeast(requiredCapacity, imul(UByteArray$__get_size__impl__g71o8f(this.g13_1), 2));
      this.g13_1 = UByteArray$__init__impl__r6hmvd(copyOf_5(UByteArray$__get_storage__impl__n13fgz(tmp0), newSize));
    }
  };
  protoOf(UByteArrayBuilder).i13 = function (c) {
    this.ax();
    var tmp = this.g13_1;
    var _unary__edvuaz = this.h13_1;
    this.h13_1 = _unary__edvuaz + 1 | 0;
    UByteArray$set_impl_eufua5(tmp, _unary__edvuaz, c);
  };
  protoOf(UByteArrayBuilder).w13 = function () {
    var tmp0 = this.g13_1;
    // Inline function 'kotlin.collections.copyOf' call
    var newSize = this.h13_1;
    return UByteArray$__init__impl__r6hmvd(copyOf_5(UByteArray$__get_storage__impl__n13fgz(tmp0), newSize));
  };
  protoOf(UByteArrayBuilder).rw = function () {
    return new UByteArray(this.w13());
  };
  function BooleanArrayBuilder$BooleanArrayBuilder_init_$Init$(bufferWithData, $this) {
    BooleanArrayBuilder.call($this, bufferWithData, bufferWithData.length);
    return $this;
  }
  function BooleanArrayBuilder$BooleanArrayBuilder_init_$Create$(bufferWithData) {
    return BooleanArrayBuilder$BooleanArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(BooleanArrayBuilder)));
  }
  function BooleanArrayBuilder$BooleanArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    BooleanArrayBuilder.call($this, booleanArray(initialCapacity), 0);
    return $this;
  }
  function BooleanArrayBuilder$BooleanArrayBuilder_init_$Create$_0(initialCapacity) {
    return BooleanArrayBuilder$BooleanArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(BooleanArrayBuilder)));
  }
  function BooleanArrayBuilder$BooleanArrayBuilder_init_$Init$_1($this) {
    BooleanArrayBuilder.call($this, booleanArray(10), 0);
    return $this;
  }
  function BooleanArrayBuilder$BooleanArrayBuilder_init_$Create$_1() {
    return BooleanArrayBuilder$BooleanArrayBuilder_init_$Init$_1(objectCreate(protoOf(BooleanArrayBuilder)));
  }
  function BooleanArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.p13_1 = bufferWithData;
    this.q13_1 = initialPosition;
  }
  protoOf(BooleanArrayBuilder).pw = function () {
    return this.q13_1;
  };
  protoOf(BooleanArrayBuilder).zw = function (requiredCapacity) {
    if (this.p13_1.length < requiredCapacity)
      this.p13_1 = copyOf_6(this.p13_1, coerceAtLeast(requiredCapacity, imul(this.p13_1.length, 2)));
  };
  protoOf(BooleanArrayBuilder).r13 = function (c) {
    this.ax();
    var tmp = this.p13_1;
    var _unary__edvuaz = this.q13_1;
    this.q13_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(BooleanArrayBuilder).rw = function () {
    return copyOf_6(this.p13_1, this.q13_1);
  };
  function get_BUILTIN_SERIALIZERS() {
    _init_properties_Primitives_kt__k0eto4();
    return BUILTIN_SERIALIZERS;
  }
  var BUILTIN_SERIALIZERS;
  var IntSerializer$instance;
  function IntSerializer$getInstance() {
    if (IntSerializer$instance == null)
      new IntSerializer();
    return IntSerializer$instance;
  }
  function IntSerializer() {
    IntSerializer$instance = this;
    this.x13_1 = new PrimitiveSerialDescriptor_0('kotlin.Int', PrimitiveKind$INT$getInstance());
  }
  protoOf(IntSerializer).do = function () {
    return this.x13_1;
  };
  protoOf(IntSerializer).y13 = function (encoder, value) {
    return encoder.es(value);
  };
  protoOf(IntSerializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.y13(encoder, typeof tmp === 'number' ? tmp : THROW_CCE());
  };
  protoOf(IntSerializer).fo = function (decoder) {
    return decoder.vq();
  };
  var StringSerializer$instance;
  function StringSerializer$getInstance() {
    if (StringSerializer$instance == null)
      new StringSerializer();
    return StringSerializer$instance;
  }
  function StringSerializer() {
    StringSerializer$instance = this;
    this.z13_1 = new PrimitiveSerialDescriptor_0('kotlin.String', PrimitiveKind$STRING$getInstance());
  }
  protoOf(StringSerializer).do = function () {
    return this.z13_1;
  };
  protoOf(StringSerializer).a14 = function (encoder, value) {
    return encoder.js(value);
  };
  protoOf(StringSerializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.a14(encoder, typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(StringSerializer).fo = function (decoder) {
    return decoder.ar();
  };
  var LongSerializer$instance;
  function LongSerializer$getInstance() {
    if (LongSerializer$instance == null)
      new LongSerializer();
    return LongSerializer$instance;
  }
  function LongSerializer() {
    LongSerializer$instance = this;
    this.b14_1 = new PrimitiveSerialDescriptor_0('kotlin.Long', PrimitiveKind$LONG$getInstance());
  }
  protoOf(LongSerializer).do = function () {
    return this.b14_1;
  };
  protoOf(LongSerializer).c14 = function (encoder, value) {
    return encoder.fs(value);
  };
  protoOf(LongSerializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.c14(encoder, typeof tmp === 'bigint' ? tmp : THROW_CCE());
  };
  protoOf(LongSerializer).fo = function (decoder) {
    return decoder.wq();
  };
  var BooleanSerializer$instance;
  function BooleanSerializer$getInstance() {
    if (BooleanSerializer$instance == null)
      new BooleanSerializer();
    return BooleanSerializer$instance;
  }
  function BooleanSerializer() {
    BooleanSerializer$instance = this;
    this.d14_1 = new PrimitiveSerialDescriptor_0('kotlin.Boolean', PrimitiveKind$BOOLEAN$getInstance());
  }
  protoOf(BooleanSerializer).do = function () {
    return this.d14_1;
  };
  protoOf(BooleanSerializer).e14 = function (encoder, value) {
    return encoder.bs(value);
  };
  protoOf(BooleanSerializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.e14(encoder, typeof tmp === 'boolean' ? tmp : THROW_CCE());
  };
  protoOf(BooleanSerializer).fo = function (decoder) {
    return decoder.sq();
  };
  var DoubleSerializer$instance;
  function DoubleSerializer$getInstance() {
    if (DoubleSerializer$instance == null)
      new DoubleSerializer();
    return DoubleSerializer$instance;
  }
  function DoubleSerializer() {
    DoubleSerializer$instance = this;
    this.f14_1 = new PrimitiveSerialDescriptor_0('kotlin.Double', PrimitiveKind$DOUBLE$getInstance());
  }
  protoOf(DoubleSerializer).do = function () {
    return this.f14_1;
  };
  protoOf(DoubleSerializer).g14 = function (encoder, value) {
    return encoder.hs(value);
  };
  protoOf(DoubleSerializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.g14(encoder, typeof tmp === 'number' ? tmp : THROW_CCE());
  };
  protoOf(DoubleSerializer).fo = function (decoder) {
    return decoder.yq();
  };
  function builtinSerializerOrNull(_this__u8e3s4) {
    _init_properties_Primitives_kt__k0eto4();
    var tmp = get_BUILTIN_SERIALIZERS().n2(_this__u8e3s4);
    return tmp == null || isInterface(tmp, KSerializer) ? tmp : THROW_CCE();
  }
  function PrimitiveDescriptorSafe(serialName, kind) {
    _init_properties_Primitives_kt__k0eto4();
    checkNameIsNotAPrimitive(serialName);
    return new PrimitiveSerialDescriptor_0(serialName, kind);
  }
  function PrimitiveSerialDescriptor$error($this) {
    throw IllegalStateException$IllegalStateException_init_$Create$('Primitive descriptor ' + $this.h14_1 + ' does not have elements');
  }
  function PrimitiveSerialDescriptor_0(serialName, kind) {
    this.h14_1 = serialName;
    this.i14_1 = kind;
  }
  protoOf(PrimitiveSerialDescriptor_0).lp = function () {
    return this.h14_1;
  };
  protoOf(PrimitiveSerialDescriptor_0).mp = function () {
    return this.i14_1;
  };
  protoOf(PrimitiveSerialDescriptor_0).op = function () {
    return 0;
  };
  protoOf(PrimitiveSerialDescriptor_0).qp = function (index) {
    PrimitiveSerialDescriptor$error(this);
  };
  protoOf(PrimitiveSerialDescriptor_0).rp = function (name) {
    PrimitiveSerialDescriptor$error(this);
  };
  protoOf(PrimitiveSerialDescriptor_0).up = function (index) {
    PrimitiveSerialDescriptor$error(this);
  };
  protoOf(PrimitiveSerialDescriptor_0).tp = function (index) {
    PrimitiveSerialDescriptor$error(this);
  };
  protoOf(PrimitiveSerialDescriptor_0).sp = function (index) {
    PrimitiveSerialDescriptor$error(this);
  };
  protoOf(PrimitiveSerialDescriptor_0).toString = function () {
    return 'PrimitiveDescriptor(' + this.h14_1 + ')';
  };
  protoOf(PrimitiveSerialDescriptor_0).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof PrimitiveSerialDescriptor_0))
      return false;
    if (this.h14_1 === other.h14_1 && equals(this.i14_1, other.i14_1))
      return true;
    return false;
  };
  protoOf(PrimitiveSerialDescriptor_0).hashCode = function () {
    return getStringHashCode(this.h14_1) + imul(31, this.i14_1.hashCode()) | 0;
  };
  function checkNameIsNotAPrimitive(serialName) {
    _init_properties_Primitives_kt__k0eto4();
    var values = get_BUILTIN_SERIALIZERS().p2();
    var _iterator__ex2g4s = values.t();
    while (_iterator__ex2g4s.u()) {
      var primitive = _iterator__ex2g4s.v();
      var primitiveName = primitive.do().lp();
      if (serialName === primitiveName) {
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(trimIndent('\n                The name of serial descriptor should uniquely identify associated serializer.\n                For serial name ' + serialName + ' there already exists ' + getKClassFromExpression(primitive).o() + '.\n                Please refer to SerialDescriptor documentation for additional information.\n            '));
      }
    }
  }
  var ByteSerializer$instance;
  function ByteSerializer$getInstance() {
    if (ByteSerializer$instance == null)
      new ByteSerializer();
    return ByteSerializer$instance;
  }
  function ByteSerializer() {
    ByteSerializer$instance = this;
    this.j14_1 = new PrimitiveSerialDescriptor_0('kotlin.Byte', PrimitiveKind$BYTE$getInstance());
  }
  protoOf(ByteSerializer).do = function () {
    return this.j14_1;
  };
  protoOf(ByteSerializer).k14 = function (encoder, value) {
    return encoder.cs(value);
  };
  protoOf(ByteSerializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.k14(encoder, typeof tmp === 'number' ? tmp : THROW_CCE());
  };
  protoOf(ByteSerializer).fo = function (decoder) {
    return decoder.tq();
  };
  var ShortSerializer$instance;
  function ShortSerializer$getInstance() {
    if (ShortSerializer$instance == null)
      new ShortSerializer();
    return ShortSerializer$instance;
  }
  function ShortSerializer() {
    ShortSerializer$instance = this;
    this.l14_1 = new PrimitiveSerialDescriptor_0('kotlin.Short', PrimitiveKind$SHORT$getInstance());
  }
  protoOf(ShortSerializer).do = function () {
    return this.l14_1;
  };
  protoOf(ShortSerializer).m14 = function (encoder, value) {
    return encoder.ds(value);
  };
  protoOf(ShortSerializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.m14(encoder, typeof tmp === 'number' ? tmp : THROW_CCE());
  };
  protoOf(ShortSerializer).fo = function (decoder) {
    return decoder.uq();
  };
  var CharSerializer$instance;
  function CharSerializer$getInstance() {
    if (CharSerializer$instance == null)
      new CharSerializer();
    return CharSerializer$instance;
  }
  function CharSerializer() {
    CharSerializer$instance = this;
    this.n14_1 = new PrimitiveSerialDescriptor_0('kotlin.Char', PrimitiveKind$CHAR$getInstance());
  }
  protoOf(CharSerializer).do = function () {
    return this.n14_1;
  };
  protoOf(CharSerializer).o14 = function (encoder, value) {
    return encoder.is(value);
  };
  protoOf(CharSerializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.o14(encoder, tmp instanceof Char ? tmp.w1_1 : THROW_CCE());
  };
  protoOf(CharSerializer).p14 = function (decoder) {
    return decoder.zq();
  };
  protoOf(CharSerializer).fo = function (decoder) {
    return new Char(this.p14(decoder));
  };
  var FloatSerializer$instance;
  function FloatSerializer$getInstance() {
    if (FloatSerializer$instance == null)
      new FloatSerializer();
    return FloatSerializer$instance;
  }
  function FloatSerializer() {
    FloatSerializer$instance = this;
    this.q14_1 = new PrimitiveSerialDescriptor_0('kotlin.Float', PrimitiveKind$FLOAT$getInstance());
  }
  protoOf(FloatSerializer).do = function () {
    return this.q14_1;
  };
  protoOf(FloatSerializer).r14 = function (encoder, value) {
    return encoder.gs(value);
  };
  protoOf(FloatSerializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.r14(encoder, typeof tmp === 'number' ? tmp : THROW_CCE());
  };
  protoOf(FloatSerializer).fo = function (decoder) {
    return decoder.xq();
  };
  var UnitSerializer$instance;
  function UnitSerializer$getInstance() {
    if (UnitSerializer$instance == null)
      new UnitSerializer();
    return UnitSerializer$instance;
  }
  function UnitSerializer() {
    UnitSerializer$instance = this;
    this.s14_1 = new ObjectSerializer('kotlin.Unit', Unit$instance);
  }
  protoOf(UnitSerializer).do = function () {
    return this.s14_1.do();
  };
  protoOf(UnitSerializer).t14 = function (encoder, value) {
    this.s14_1.vo(encoder, Unit$instance);
  };
  protoOf(UnitSerializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.t14(encoder, tmp instanceof Unit ? tmp : THROW_CCE());
  };
  protoOf(UnitSerializer).u14 = function (decoder) {
    this.s14_1.fo(decoder);
  };
  protoOf(UnitSerializer).fo = function (decoder) {
    this.u14(decoder);
    return Unit$instance;
  };
  var properties_initialized_Primitives_kt_6dpii6;
  function _init_properties_Primitives_kt__k0eto4() {
    var state = properties_initialized_Primitives_kt_6dpii6;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_Primitives_kt_6dpii6 = 0;
    try {
      BUILTIN_SERIALIZERS = initBuiltins();
    } catch ($p) {
      var reason = $p;
      properties_initialized_Primitives_kt_6dpii6 = 2;
      staticInitializationFailure(reason);
    }
  }
  var NamedValueDecoder$static_init_state;
  function NamedValueDecoder$static_init() {
    var state = NamedValueDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(NamedValueDecoder);
    }
    NamedValueDecoder$static_init_state = 0;
    try {
      TaggedDecoder$static_init();
    } catch ($p) {
      var reason = $p;
      NamedValueDecoder$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function NamedValueDecoder() {
    NamedValueDecoder$static_init();
    TaggedDecoder.call(this);
  }
  protoOf(NamedValueDecoder).x14 = function (_this__u8e3s4, index) {
    return this.z14(this.y14(_this__u8e3s4, index));
  };
  protoOf(NamedValueDecoder).z14 = function (nestedName) {
    var tmp0_elvis_lhs = this.c15();
    return this.d15(tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs, nestedName);
  };
  protoOf(NamedValueDecoder).y14 = function (descriptor, index) {
    return descriptor.qp(index);
  };
  protoOf(NamedValueDecoder).d15 = function (parentName, childName) {
    var tmp;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(parentName) === 0) {
      tmp = childName;
    } else {
      tmp = parentName + '.' + childName;
    }
    return tmp;
  };
  protoOf(NamedValueDecoder).e15 = function () {
    return this.a15_1.r() ? '$' : joinToString(this.a15_1, '.', '$.');
  };
  function NamedValueEncoder() {
    TaggedEncoder.call(this);
  }
  protoOf(NamedValueEncoder).x14 = function (_this__u8e3s4, index) {
    return this.z14(this.y14(_this__u8e3s4, index));
  };
  protoOf(NamedValueEncoder).z14 = function (nestedName) {
    var tmp0_elvis_lhs = this.c15();
    return this.d15(tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs, nestedName);
  };
  protoOf(NamedValueEncoder).y14 = function (descriptor, index) {
    return descriptor.qp(index);
  };
  protoOf(NamedValueEncoder).d15 = function (parentName, childName) {
    var tmp;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(parentName) === 0) {
      tmp = childName;
    } else {
      tmp = parentName + '.' + childName;
    }
    return tmp;
  };
  var TaggedDecoder$static_init_state;
  function TaggedDecoder$static_init() {
    var state = TaggedDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(TaggedDecoder);
    }
    TaggedDecoder$static_init_state = 0;
  }
  function TaggedDecoder$tagBlock($this, tag, block) {
    $this.s15(tag);
    var r = block();
    if (!$this.b15_1) {
      $this.t15();
    }
    $this.b15_1 = false;
    return r;
  }
  function TaggedDecoder$TaggedDecoder$decodeSerializableElement$lambda(this$0, $deserializer, $previousValue) {
    return function () {
      return this$0.dr($deserializer, $previousValue);
    };
  }
  function TaggedDecoder$TaggedDecoder$decodeNullableSerializableElement$lambda(this$0, $deserializer, $previousValue) {
    return function () {
      var tmp0 = this$0;
      // Inline function 'kotlinx.serialization.encoding.decodeIfNullable' call
      var isNullabilitySupported = $deserializer.do().ep();
      var tmp;
      if (isNullabilitySupported || tmp0.qq()) {
        tmp = this$0.dr($deserializer, $previousValue);
      } else {
        tmp = tmp0.rq();
      }
      return tmp;
    };
  }
  function TaggedDecoder() {
    TaggedDecoder$static_init();
    // Inline function 'kotlin.collections.arrayListOf' call
    this.a15_1 = ArrayList$ArrayList_init_$Create$_0();
    this.b15_1 = false;
  }
  protoOf(TaggedDecoder).ur = function () {
    return EmptySerializersModule_0();
  };
  protoOf(TaggedDecoder).f15 = function (tag) {
    throw SerializationException$SerializationException_init_$Create$_0(toString(getKClassFromExpression(this)) + " can't retrieve untyped values");
  };
  protoOf(TaggedDecoder).g15 = function (tag) {
    return true;
  };
  protoOf(TaggedDecoder).h15 = function (tag) {
    var tmp = this.f15(tag);
    return typeof tmp === 'boolean' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).i15 = function (tag) {
    var tmp = this.f15(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).j15 = function (tag) {
    var tmp = this.f15(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).k15 = function (tag) {
    var tmp = this.f15(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).l15 = function (tag) {
    var tmp = this.f15(tag);
    return typeof tmp === 'bigint' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).m15 = function (tag) {
    var tmp = this.f15(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).n15 = function (tag) {
    var tmp = this.f15(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).o15 = function (tag) {
    var tmp = this.f15(tag);
    return tmp instanceof Char ? tmp.w1_1 : THROW_CCE();
  };
  protoOf(TaggedDecoder).p15 = function (tag) {
    var tmp = this.f15(tag);
    return typeof tmp === 'string' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).q15 = function (tag, enumDescriptor) {
    var tmp = this.f15(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).r15 = function (tag, inlineDescriptor) {
    // Inline function 'kotlin.apply' call
    this.s15(tag);
    return this;
  };
  protoOf(TaggedDecoder).dr = function (deserializer, previousValue) {
    return this.er(deserializer);
  };
  protoOf(TaggedDecoder).cr = function (descriptor) {
    return this.r15(this.t15(), descriptor);
  };
  protoOf(TaggedDecoder).qq = function () {
    var tmp0_elvis_lhs = this.c15();
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var currentTag = tmp;
    return this.g15(currentTag);
  };
  protoOf(TaggedDecoder).rq = function () {
    return null;
  };
  protoOf(TaggedDecoder).sq = function () {
    return this.h15(this.t15());
  };
  protoOf(TaggedDecoder).tq = function () {
    return this.i15(this.t15());
  };
  protoOf(TaggedDecoder).uq = function () {
    return this.j15(this.t15());
  };
  protoOf(TaggedDecoder).vq = function () {
    return this.k15(this.t15());
  };
  protoOf(TaggedDecoder).wq = function () {
    return this.l15(this.t15());
  };
  protoOf(TaggedDecoder).xq = function () {
    return this.m15(this.t15());
  };
  protoOf(TaggedDecoder).yq = function () {
    return this.n15(this.t15());
  };
  protoOf(TaggedDecoder).zq = function () {
    return this.o15(this.t15());
  };
  protoOf(TaggedDecoder).ar = function () {
    return this.p15(this.t15());
  };
  protoOf(TaggedDecoder).br = function (enumDescriptor) {
    return this.q15(this.t15(), enumDescriptor);
  };
  protoOf(TaggedDecoder).fr = function (descriptor) {
    return this;
  };
  protoOf(TaggedDecoder).gr = function (descriptor) {
  };
  protoOf(TaggedDecoder).hr = function (descriptor, index) {
    return this.h15(this.x14(descriptor, index));
  };
  protoOf(TaggedDecoder).ir = function (descriptor, index) {
    return this.i15(this.x14(descriptor, index));
  };
  protoOf(TaggedDecoder).jr = function (descriptor, index) {
    return this.j15(this.x14(descriptor, index));
  };
  protoOf(TaggedDecoder).kr = function (descriptor, index) {
    return this.k15(this.x14(descriptor, index));
  };
  protoOf(TaggedDecoder).lr = function (descriptor, index) {
    return this.l15(this.x14(descriptor, index));
  };
  protoOf(TaggedDecoder).mr = function (descriptor, index) {
    return this.m15(this.x14(descriptor, index));
  };
  protoOf(TaggedDecoder).nr = function (descriptor, index) {
    return this.n15(this.x14(descriptor, index));
  };
  protoOf(TaggedDecoder).or = function (descriptor, index) {
    return this.o15(this.x14(descriptor, index));
  };
  protoOf(TaggedDecoder).pr = function (descriptor, index) {
    return this.p15(this.x14(descriptor, index));
  };
  protoOf(TaggedDecoder).qr = function (descriptor, index) {
    return this.r15(this.x14(descriptor, index), descriptor.tp(index));
  };
  protoOf(TaggedDecoder).rr = function (descriptor, index, deserializer, previousValue) {
    var tmp = this.x14(descriptor, index);
    return TaggedDecoder$tagBlock(this, tmp, TaggedDecoder$TaggedDecoder$decodeSerializableElement$lambda(this, deserializer, previousValue));
  };
  protoOf(TaggedDecoder).tr = function (descriptor, index, deserializer, previousValue) {
    var tmp = this.x14(descriptor, index);
    return TaggedDecoder$tagBlock(this, tmp, TaggedDecoder$TaggedDecoder$decodeNullableSerializableElement$lambda(this, deserializer, previousValue));
  };
  protoOf(TaggedDecoder).c15 = function () {
    return lastOrNull(this.a15_1);
  };
  protoOf(TaggedDecoder).s15 = function (name) {
    this.a15_1.c1(name);
  };
  protoOf(TaggedDecoder).t15 = function () {
    var r = this.a15_1.u2(get_lastIndex_0(this.a15_1));
    this.b15_1 = true;
    return r;
  };
  function TaggedEncoder$encodeElement($this, desc, index) {
    var tag = $this.x14(desc, index);
    $this.s15(tag);
    return true;
  }
  function TaggedEncoder() {
    // Inline function 'kotlin.collections.arrayListOf' call
    this.v15_1 = ArrayList$ArrayList_init_$Create$_0();
  }
  protoOf(TaggedEncoder).ur = function () {
    return EmptySerializersModule_0();
  };
  protoOf(TaggedEncoder).w15 = function (tag, value) {
    throw SerializationException$SerializationException_init_$Create$_0('Non-serializable ' + toString(getKClassFromExpression(value)) + ' is not supported by ' + toString(getKClassFromExpression(this)) + ' encoder');
  };
  protoOf(TaggedEncoder).x15 = function (tag) {
  };
  protoOf(TaggedEncoder).y15 = function (tag) {
    throw SerializationException$SerializationException_init_$Create$_0('null is not supported');
  };
  protoOf(TaggedEncoder).z15 = function (tag, value) {
    return this.w15(tag, value);
  };
  protoOf(TaggedEncoder).a16 = function (tag, value) {
    return this.w15(tag, value);
  };
  protoOf(TaggedEncoder).b16 = function (tag, value) {
    return this.w15(tag, value);
  };
  protoOf(TaggedEncoder).c16 = function (tag, value) {
    return this.w15(tag, value);
  };
  protoOf(TaggedEncoder).d16 = function (tag, value) {
    return this.w15(tag, value);
  };
  protoOf(TaggedEncoder).e16 = function (tag, value) {
    return this.w15(tag, value);
  };
  protoOf(TaggedEncoder).f16 = function (tag, value) {
    return this.w15(tag, value);
  };
  protoOf(TaggedEncoder).g16 = function (tag, value) {
    return this.w15(tag, new Char(value));
  };
  protoOf(TaggedEncoder).h16 = function (tag, value) {
    return this.w15(tag, value);
  };
  protoOf(TaggedEncoder).i16 = function (tag, enumDescriptor, ordinal) {
    return this.w15(tag, ordinal);
  };
  protoOf(TaggedEncoder).j16 = function (tag, inlineDescriptor) {
    // Inline function 'kotlin.apply' call
    this.s15(tag);
    return this;
  };
  protoOf(TaggedEncoder).ls = function (descriptor) {
    return this.j16(this.t15(), descriptor);
  };
  protoOf(TaggedEncoder).at = function () {
    return this.x15(this.l16());
  };
  protoOf(TaggedEncoder).as = function () {
    return this.y15(this.t15());
  };
  protoOf(TaggedEncoder).bs = function (value) {
    return this.f16(this.t15(), value);
  };
  protoOf(TaggedEncoder).cs = function (value) {
    return this.a16(this.t15(), value);
  };
  protoOf(TaggedEncoder).ds = function (value) {
    return this.b16(this.t15(), value);
  };
  protoOf(TaggedEncoder).es = function (value) {
    return this.z15(this.t15(), value);
  };
  protoOf(TaggedEncoder).fs = function (value) {
    return this.c16(this.t15(), value);
  };
  protoOf(TaggedEncoder).gs = function (value) {
    return this.d16(this.t15(), value);
  };
  protoOf(TaggedEncoder).hs = function (value) {
    return this.e16(this.t15(), value);
  };
  protoOf(TaggedEncoder).is = function (value) {
    return this.g16(this.t15(), value);
  };
  protoOf(TaggedEncoder).js = function (value) {
    return this.h16(this.t15(), value);
  };
  protoOf(TaggedEncoder).ks = function (enumDescriptor, index) {
    return this.i16(this.t15(), enumDescriptor, index);
  };
  protoOf(TaggedEncoder).fr = function (descriptor) {
    return this;
  };
  protoOf(TaggedEncoder).gr = function (descriptor) {
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!this.v15_1.r()) {
      this.t15();
    }
    this.k16(descriptor);
  };
  protoOf(TaggedEncoder).k16 = function (descriptor) {
  };
  protoOf(TaggedEncoder).ms = function (descriptor, index, value) {
    return this.f16(this.x14(descriptor, index), value);
  };
  protoOf(TaggedEncoder).ns = function (descriptor, index, value) {
    return this.a16(this.x14(descriptor, index), value);
  };
  protoOf(TaggedEncoder).os = function (descriptor, index, value) {
    return this.b16(this.x14(descriptor, index), value);
  };
  protoOf(TaggedEncoder).ps = function (descriptor, index, value) {
    return this.z15(this.x14(descriptor, index), value);
  };
  protoOf(TaggedEncoder).qs = function (descriptor, index, value) {
    return this.c16(this.x14(descriptor, index), value);
  };
  protoOf(TaggedEncoder).rs = function (descriptor, index, value) {
    return this.d16(this.x14(descriptor, index), value);
  };
  protoOf(TaggedEncoder).ss = function (descriptor, index, value) {
    return this.e16(this.x14(descriptor, index), value);
  };
  protoOf(TaggedEncoder).ts = function (descriptor, index, value) {
    return this.g16(this.x14(descriptor, index), value);
  };
  protoOf(TaggedEncoder).us = function (descriptor, index, value) {
    return this.h16(this.x14(descriptor, index), value);
  };
  protoOf(TaggedEncoder).vs = function (descriptor, index) {
    return this.j16(this.x14(descriptor, index), descriptor.tp(index));
  };
  protoOf(TaggedEncoder).ws = function (descriptor, index, serializer, value) {
    if (TaggedEncoder$encodeElement(this, descriptor, index)) {
      this.xs(serializer, value);
    }
  };
  protoOf(TaggedEncoder).ys = function (descriptor, index, serializer, value) {
    if (TaggedEncoder$encodeElement(this, descriptor, index)) {
      this.zs(serializer, value);
    }
  };
  protoOf(TaggedEncoder).l16 = function () {
    return last(this.v15_1);
  };
  protoOf(TaggedEncoder).c15 = function () {
    return lastOrNull(this.v15_1);
  };
  protoOf(TaggedEncoder).s15 = function (name) {
    this.v15_1.c1(name);
  };
  protoOf(TaggedEncoder).t15 = function () {
    var tmp;
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!this.v15_1.r()) {
      tmp = this.v15_1.u2(get_lastIndex_0(this.v15_1));
    } else {
      throw SerializationException$SerializationException_init_$Create$_0('No tag in stack for requested element');
    }
    return tmp;
  };
  function get_NULL() {
    _init_properties_Tuples_kt__dz0qyd();
    return NULL;
  }
  var NULL;
  function MapEntrySerializer$MapEntry(key, value) {
    this.m16_1 = key;
    this.n16_1 = value;
  }
  protoOf(MapEntrySerializer$MapEntry).m1 = function () {
    return this.m16_1;
  };
  protoOf(MapEntrySerializer$MapEntry).n1 = function () {
    return this.n16_1;
  };
  protoOf(MapEntrySerializer$MapEntry).toString = function () {
    return 'MapEntry(' + 'key=' + toString_0(this.m16_1) + ', ' + 'value=' + toString_0(this.n16_1) + ')';
  };
  protoOf(MapEntrySerializer$MapEntry).hashCode = function () {
    var result = this.m16_1 == null ? 0 : hashCode(this.m16_1);
    result = imul(result, 31) + (this.n16_1 == null ? 0 : hashCode(this.n16_1)) | 0;
    return result;
  };
  protoOf(MapEntrySerializer$MapEntry).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof MapEntrySerializer$MapEntry))
      return false;
    if (!equals(this.m16_1, other.m16_1))
      return false;
    if (!equals(this.n16_1, other.n16_1))
      return false;
    return true;
  };
  function MapEntrySerializer$MapEntrySerializer$descriptor$lambda($keySerializer, $valueSerializer) {
    return function ($this$buildSerialDescriptor) {
      $this$buildSerialDescriptor.ro('key', $keySerializer.do());
      $this$buildSerialDescriptor.ro('value', $valueSerializer.do());
      return Unit$instance;
    };
  }
  function MapEntrySerializer_0(keySerializer, valueSerializer) {
    KeyValueSerializer.call(this, keySerializer, valueSerializer);
    var tmp = StructureKind$MAP$getInstance();
    this.q16_1 = buildSerialDescriptor('kotlin.collections.Map.Entry', tmp, [], MapEntrySerializer$MapEntrySerializer$descriptor$lambda(keySerializer, valueSerializer));
  }
  protoOf(MapEntrySerializer_0).do = function () {
    return this.q16_1;
  };
  protoOf(MapEntrySerializer_0).r16 = function (_this__u8e3s4) {
    return _this__u8e3s4.m1();
  };
  protoOf(MapEntrySerializer_0).s16 = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.r16(isInterface(tmp, Map$Entry) ? tmp : THROW_CCE());
  };
  protoOf(MapEntrySerializer_0).t16 = function (_this__u8e3s4) {
    return _this__u8e3s4.n1();
  };
  protoOf(MapEntrySerializer_0).u16 = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.t16(isInterface(tmp, Map$Entry) ? tmp : THROW_CCE());
  };
  protoOf(MapEntrySerializer_0).v16 = function (key, value) {
    return new MapEntrySerializer$MapEntry(key, value);
  };
  function PairSerializer$PairSerializer$descriptor$lambda($keySerializer, $valueSerializer) {
    return function ($this$buildClassSerialDescriptor) {
      $this$buildClassSerialDescriptor.ro('first', $keySerializer.do());
      $this$buildClassSerialDescriptor.ro('second', $valueSerializer.do());
      return Unit$instance;
    };
  }
  function PairSerializer_0(keySerializer, valueSerializer) {
    KeyValueSerializer.call(this, keySerializer, valueSerializer);
    this.b17_1 = buildClassSerialDescriptor('kotlin.Pair', [], PairSerializer$PairSerializer$descriptor$lambda(keySerializer, valueSerializer));
  }
  protoOf(PairSerializer_0).do = function () {
    return this.b17_1;
  };
  protoOf(PairSerializer_0).c17 = function (_this__u8e3s4) {
    return _this__u8e3s4.bf_1;
  };
  protoOf(PairSerializer_0).s16 = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.c17(tmp instanceof Pair ? tmp : THROW_CCE());
  };
  protoOf(PairSerializer_0).d17 = function (_this__u8e3s4) {
    return _this__u8e3s4.cf_1;
  };
  protoOf(PairSerializer_0).u16 = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.d17(tmp instanceof Pair ? tmp : THROW_CCE());
  };
  protoOf(PairSerializer_0).v16 = function (key, value) {
    return to(key, value);
  };
  function TripleSerializer$decodeSequentially($this, composite) {
    var a = composite.sr($this.h17_1, 0, $this.e17_1);
    var b = composite.sr($this.h17_1, 1, $this.f17_1);
    var c = composite.sr($this.h17_1, 2, $this.g17_1);
    composite.gr($this.h17_1);
    return new Triple(a, b, c);
  }
  function TripleSerializer$decodeStructure($this, composite) {
    var a = get_NULL();
    var b = get_NULL();
    var c = get_NULL();
    mainLoop: while (true) {
      var index = composite.wr($this.h17_1);
      switch (index) {
        case -1:
          break mainLoop;
        case 0:
          a = composite.sr($this.h17_1, 0, $this.e17_1);
          break;
        case 1:
          b = composite.sr($this.h17_1, 1, $this.f17_1);
          break;
        case 2:
          c = composite.sr($this.h17_1, 2, $this.g17_1);
          break;
        default:
          throw SerializationException$SerializationException_init_$Create$_0('Unexpected index ' + index);
      }
    }
    composite.gr($this.h17_1);
    if (a === get_NULL())
      throw SerializationException$SerializationException_init_$Create$_0("Element 'first' is missing");
    if (b === get_NULL())
      throw SerializationException$SerializationException_init_$Create$_0("Element 'second' is missing");
    if (c === get_NULL())
      throw SerializationException$SerializationException_init_$Create$_0("Element 'third' is missing");
    return new Triple(a, b, c);
  }
  function TripleSerializer$TripleSerializer$descriptor$lambda(this$0) {
    return function ($this$buildClassSerialDescriptor) {
      $this$buildClassSerialDescriptor.ro('first', this$0.e17_1.do());
      $this$buildClassSerialDescriptor.ro('second', this$0.f17_1.do());
      $this$buildClassSerialDescriptor.ro('third', this$0.g17_1.do());
      return Unit$instance;
    };
  }
  function TripleSerializer_0(aSerializer, bSerializer, cSerializer) {
    this.e17_1 = aSerializer;
    this.f17_1 = bSerializer;
    this.g17_1 = cSerializer;
    this.h17_1 = buildClassSerialDescriptor('kotlin.Triple', [], TripleSerializer$TripleSerializer$descriptor$lambda(this));
  }
  protoOf(TripleSerializer_0).do = function () {
    return this.h17_1;
  };
  protoOf(TripleSerializer_0).i17 = function (encoder, value) {
    var structuredEncoder = encoder.fr(this.h17_1);
    structuredEncoder.ws(this.h17_1, 0, this.e17_1, value.lm_1);
    structuredEncoder.ws(this.h17_1, 1, this.f17_1, value.mm_1);
    structuredEncoder.ws(this.h17_1, 2, this.g17_1, value.nm_1);
    structuredEncoder.gr(this.h17_1);
  };
  protoOf(TripleSerializer_0).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.i17(encoder, tmp instanceof Triple ? tmp : THROW_CCE());
  };
  protoOf(TripleSerializer_0).fo = function (decoder) {
    var composite = decoder.fr(this.h17_1);
    if (composite.vr()) {
      return TripleSerializer$decodeSequentially(this, composite);
    }
    return TripleSerializer$decodeStructure(this, composite);
  };
  function KeyValueSerializer(keySerializer, valueSerializer) {
    this.w16_1 = keySerializer;
    this.x16_1 = valueSerializer;
  }
  protoOf(KeyValueSerializer).y16 = function (encoder, value) {
    var structuredEncoder = encoder.fr(this.do());
    structuredEncoder.ws(this.do(), 0, this.w16_1, this.s16(value));
    structuredEncoder.ws(this.do(), 1, this.x16_1, this.u16(value));
    structuredEncoder.gr(this.do());
  };
  protoOf(KeyValueSerializer).eo = function (encoder, value) {
    return this.y16(encoder, value);
  };
  protoOf(KeyValueSerializer).fo = function (decoder) {
    // Inline function 'kotlinx.serialization.encoding.decodeStructure' call
    var descriptor = this.do();
    var composite = decoder.fr(descriptor);
    var tmp$ret$1;
    $l$block: {
      if (composite.vr()) {
        var key = composite.sr(this.do(), 0, this.w16_1);
        var value = composite.sr(this.do(), 1, this.x16_1);
        tmp$ret$1 = this.v16(key, value);
        break $l$block;
      }
      var key_0 = get_NULL();
      var value_0 = get_NULL();
      mainLoop: while (true) {
        var idx = composite.wr(this.do());
        switch (idx) {
          case -1:
            break mainLoop;
          case 0:
            key_0 = composite.sr(this.do(), 0, this.w16_1);
            break;
          case 1:
            value_0 = composite.sr(this.do(), 1, this.x16_1);
            break;
          default:
            throw SerializationException$SerializationException_init_$Create$_0('Invalid index: ' + idx);
        }
      }
      if (key_0 === get_NULL())
        throw SerializationException$SerializationException_init_$Create$_0("Element 'key' is missing");
      if (value_0 === get_NULL())
        throw SerializationException$SerializationException_init_$Create$_0("Element 'value' is missing");
      tmp$ret$1 = this.v16(key_0, value_0);
    }
    var result = tmp$ret$1;
    composite.gr(descriptor);
    return result;
  };
  var properties_initialized_Tuples_kt_3vs7ar;
  function _init_properties_Tuples_kt__dz0qyd() {
    var state = properties_initialized_Tuples_kt_3vs7ar;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_Tuples_kt_3vs7ar = 0;
    try {
      NULL = new Object();
    } catch ($p) {
      var reason = $p;
      properties_initialized_Tuples_kt_3vs7ar = 2;
      staticInitializationFailure(reason);
    }
  }
  var ULongSerializer$instance;
  function ULongSerializer$getInstance() {
    if (ULongSerializer$instance == null)
      new ULongSerializer();
    return ULongSerializer$instance;
  }
  function ULongSerializer() {
    ULongSerializer$instance = this;
    this.j17_1 = InlinePrimitiveDescriptor('kotlin.ULong', serializer_5(Long$Companion$instance));
  }
  protoOf(ULongSerializer).do = function () {
    return this.j17_1;
  };
  protoOf(ULongSerializer).k17 = function (encoder, value) {
    var tmp = encoder.ls(this.j17_1);
    // Inline function 'kotlin.ULong.toLong' call
    var tmp$ret$0 = ULong$__get_data__impl__cmi1vp(value);
    tmp.fs(tmp$ret$0);
  };
  protoOf(ULongSerializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.k17(encoder, tmp instanceof ULong ? tmp.pn_1 : THROW_CCE());
  };
  protoOf(ULongSerializer).l17 = function (decoder) {
    // Inline function 'kotlin.toULong' call
    var this_0 = decoder.cr(this.j17_1).wq();
    return ULong$__init__impl__fjierw(this_0);
  };
  protoOf(ULongSerializer).fo = function (decoder) {
    return new ULong(this.l17(decoder));
  };
  var UIntSerializer$instance;
  function UIntSerializer$getInstance() {
    if (UIntSerializer$instance == null)
      new UIntSerializer();
    return UIntSerializer$instance;
  }
  function UIntSerializer() {
    UIntSerializer$instance = this;
    this.m17_1 = InlinePrimitiveDescriptor('kotlin.UInt', serializer_6(IntCompanionObject$instance));
  }
  protoOf(UIntSerializer).do = function () {
    return this.m17_1;
  };
  protoOf(UIntSerializer).n17 = function (encoder, value) {
    var tmp = encoder.ls(this.m17_1);
    // Inline function 'kotlin.UInt.toInt' call
    var tmp$ret$0 = UInt$__get_data__impl__yvdep0(value);
    tmp.es(tmp$ret$0);
  };
  protoOf(UIntSerializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.n17(encoder, tmp instanceof UInt ? tmp.gn_1 : THROW_CCE());
  };
  protoOf(UIntSerializer).o17 = function (decoder) {
    // Inline function 'kotlin.toUInt' call
    var this_0 = decoder.cr(this.m17_1).vq();
    return UInt$__init__impl__unqkj9(this_0);
  };
  protoOf(UIntSerializer).fo = function (decoder) {
    return new UInt(this.o17(decoder));
  };
  var UByteSerializer$instance;
  function UByteSerializer$getInstance() {
    if (UByteSerializer$instance == null)
      new UByteSerializer();
    return UByteSerializer$instance;
  }
  function UByteSerializer() {
    UByteSerializer$instance = this;
    this.p17_1 = InlinePrimitiveDescriptor('kotlin.UByte', serializer_7(ByteCompanionObject$instance));
  }
  protoOf(UByteSerializer).do = function () {
    return this.p17_1;
  };
  protoOf(UByteSerializer).q17 = function (encoder, value) {
    var tmp = encoder.ls(this.p17_1);
    // Inline function 'kotlin.UByte.toByte' call
    var tmp$ret$0 = UByte$__get_data__impl__8eji49(value);
    tmp.cs(tmp$ret$0);
  };
  protoOf(UByteSerializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.q17(encoder, tmp instanceof UByte ? tmp.xm_1 : THROW_CCE());
  };
  protoOf(UByteSerializer).r17 = function (decoder) {
    // Inline function 'kotlin.toUByte' call
    var this_0 = decoder.cr(this.p17_1).tq();
    return UByte$__init__impl__jlrdug(this_0);
  };
  protoOf(UByteSerializer).fo = function (decoder) {
    return new UByte(this.r17(decoder));
  };
  var UShortSerializer$instance;
  function UShortSerializer$getInstance() {
    if (UShortSerializer$instance == null)
      new UShortSerializer();
    return UShortSerializer$instance;
  }
  function UShortSerializer() {
    UShortSerializer$instance = this;
    this.s17_1 = InlinePrimitiveDescriptor('kotlin.UShort', serializer_8(ShortCompanionObject$instance));
  }
  protoOf(UShortSerializer).do = function () {
    return this.s17_1;
  };
  protoOf(UShortSerializer).t17 = function (encoder, value) {
    var tmp = encoder.ls(this.s17_1);
    // Inline function 'kotlin.UShort.toShort' call
    var tmp$ret$0 = UShort$__get_data__impl__lsr6bz(value);
    tmp.ds(tmp$ret$0);
  };
  protoOf(UShortSerializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.t17(encoder, tmp instanceof UShort ? tmp.yn_1 : THROW_CCE());
  };
  protoOf(UShortSerializer).u17 = function (decoder) {
    // Inline function 'kotlin.toUShort' call
    var this_0 = decoder.cr(this.s17_1).uq();
    return UShort$__init__impl__7pn4oy(this_0);
  };
  protoOf(UShortSerializer).fo = function (decoder) {
    return new UShort(this.u17(decoder));
  };
  function get_EmptySerializersModuleLegacyJs() {
    _init_properties_SerializersModule_kt__u78ha3();
    return EmptySerializersModule;
  }
  var EmptySerializersModule;
  function SerializersModule() {
  }
  protoOf(SerializersModule).ap = function (kClass, typeArgumentsSerializers, $super) {
    typeArgumentsSerializers = typeArgumentsSerializers === VOID ? emptyList() : typeArgumentsSerializers;
    return $super === VOID ? this.bp(kClass, typeArgumentsSerializers) : $super.bp.call(this, kClass, typeArgumentsSerializers);
  };
  function SerialModuleImpl(class2ContextualFactory, polyBase2Serializers, polyBase2DefaultSerializerProvider, polyBase2NamedSerializers, polyBase2DefaultDeserializerProvider, hasInterfaceContextualSerializers) {
    SerializersModule.call(this);
    this.w17_1 = class2ContextualFactory;
    this.x17_1 = polyBase2Serializers;
    this.y17_1 = polyBase2DefaultSerializerProvider;
    this.z17_1 = polyBase2NamedSerializers;
    this.a18_1 = polyBase2DefaultDeserializerProvider;
    this.b18_1 = hasInterfaceContextualSerializers;
  }
  protoOf(SerialModuleImpl).zo = function () {
    return this.b18_1;
  };
  protoOf(SerialModuleImpl).et = function (baseClass, value) {
    if (!baseClass.qa(value))
      return null;
    var tmp0_safe_receiver = this.x17_1.n2(baseClass);
    var tmp = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.n2(getKClassFromExpression(value));
    var registered = !(tmp == null) && isInterface(tmp, SerializationStrategy) ? tmp : null;
    if (!(registered == null))
      return registered;
    var tmp_0 = this.y17_1.n2(baseClass);
    var tmp1_safe_receiver = !(tmp_0 == null) && typeof tmp_0 === 'function' ? tmp_0 : null;
    return tmp1_safe_receiver == null ? null : tmp1_safe_receiver(value);
  };
  protoOf(SerialModuleImpl).dt = function (baseClass, serializedClassName) {
    var tmp0_safe_receiver = this.z17_1.n2(baseClass);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.collections.get' call
      tmp = (isInterface(tmp0_safe_receiver, KtMap) ? tmp0_safe_receiver : THROW_CCE()).n2(serializedClassName);
    }
    var tmp_0 = tmp;
    var registered = !(tmp_0 == null) && isInterface(tmp_0, KSerializer) ? tmp_0 : null;
    if (!(registered == null))
      return registered;
    var tmp_1 = this.a18_1.n2(baseClass);
    var tmp1_safe_receiver = !(tmp_1 == null) && typeof tmp_1 === 'function' ? tmp_1 : null;
    return tmp1_safe_receiver == null ? null : tmp1_safe_receiver(serializedClassName);
  };
  protoOf(SerialModuleImpl).bp = function (kClass, typeArgumentsSerializers) {
    var tmp0_safe_receiver = this.w17_1.n2(kClass);
    var tmp = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.c18(typeArgumentsSerializers);
    return tmp == null || isInterface(tmp, KSerializer) ? tmp : null;
  };
  protoOf(SerialModuleImpl).v17 = function (collector) {
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s = this.w17_1.l1().t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      // Inline function 'kotlin.collections.component1' call
      var kclass = element.m1();
      // Inline function 'kotlin.collections.component2' call
      var serial = element.n1();
      if (serial instanceof ContextualProvider$Argless) {
        var tmp = isInterface(kclass, KClass) ? kclass : THROW_CCE();
        var tmp_0 = serial.f18_1;
        collector.g18(tmp, isInterface(tmp_0, KSerializer) ? tmp_0 : THROW_CCE());
      } else {
        if (serial instanceof ContextualProvider$WithTypeArguments) {
          collector.e18(kclass, serial.d18_1);
        } else {
          noWhenBranchMatchedException();
        }
      }
    }
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s_0 = this.x17_1.l1().t();
    while (_iterator__ex2g4s_0.u()) {
      var element_0 = _iterator__ex2g4s_0.v();
      // Inline function 'kotlin.collections.component1' call
      var baseClass = element_0.m1();
      // Inline function 'kotlin.collections.component2' call
      var classMap = element_0.n1();
      // Inline function 'kotlin.collections.forEach' call
      // Inline function 'kotlin.collections.iterator' call
      var _iterator__ex2g4s_1 = classMap.l1().t();
      while (_iterator__ex2g4s_1.u()) {
        var element_1 = _iterator__ex2g4s_1.v();
        // Inline function 'kotlin.collections.component1' call
        var actualClass = element_1.m1();
        // Inline function 'kotlin.collections.component2' call
        var serializer = element_1.n1();
        var tmp_1 = isInterface(baseClass, KClass) ? baseClass : THROW_CCE();
        var tmp_2 = isInterface(actualClass, KClass) ? actualClass : THROW_CCE();
        // Inline function 'kotlinx.serialization.internal.cast' call
        var tmp$ret$15 = isInterface(serializer, KSerializer) ? serializer : THROW_CCE();
        collector.h18(tmp_1, tmp_2, tmp$ret$15);
      }
    }
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s_2 = this.y17_1.l1().t();
    while (_iterator__ex2g4s_2.u()) {
      var element_2 = _iterator__ex2g4s_2.v();
      // Inline function 'kotlin.collections.component1' call
      var baseClass_0 = element_2.m1();
      // Inline function 'kotlin.collections.component2' call
      var provider = element_2.n1();
      var tmp_3 = isInterface(baseClass_0, KClass) ? baseClass_0 : THROW_CCE();
      collector.i18(tmp_3, typeof provider === 'function' ? provider : THROW_CCE());
    }
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s_3 = this.a18_1.l1().t();
    while (_iterator__ex2g4s_3.u()) {
      var element_3 = _iterator__ex2g4s_3.v();
      // Inline function 'kotlin.collections.component1' call
      var baseClass_1 = element_3.m1();
      // Inline function 'kotlin.collections.component2' call
      var provider_0 = element_3.n1();
      var tmp_4 = isInterface(baseClass_1, KClass) ? baseClass_1 : THROW_CCE();
      collector.j18(tmp_4, typeof provider_0 === 'function' ? provider_0 : THROW_CCE());
    }
  };
  function ContextualProvider$Argless(serializer) {
    ContextualProvider.call(this);
    this.f18_1 = serializer;
  }
  protoOf(ContextualProvider$Argless).c18 = function (typeArgumentsSerializers) {
    return this.f18_1;
  };
  protoOf(ContextualProvider$Argless).equals = function (other) {
    var tmp;
    if (other instanceof ContextualProvider$Argless) {
      tmp = equals(other.f18_1, this.f18_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(ContextualProvider$Argless).hashCode = function () {
    return hashCode(this.f18_1);
  };
  function ContextualProvider$WithTypeArguments(provider) {
    ContextualProvider.call(this);
    this.d18_1 = provider;
  }
  protoOf(ContextualProvider$WithTypeArguments).c18 = function (typeArgumentsSerializers) {
    return this.d18_1(typeArgumentsSerializers);
  };
  function ContextualProvider() {
  }
  var properties_initialized_SerializersModule_kt_fjigjn;
  function _init_properties_SerializersModule_kt__u78ha3() {
    var state = properties_initialized_SerializersModule_kt_fjigjn;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_SerializersModule_kt_fjigjn = 0;
    try {
      EmptySerializersModule = new SerialModuleImpl(emptyMap(), emptyMap(), emptyMap(), emptyMap(), emptyMap(), false);
    } catch ($p) {
      var reason = $p;
      properties_initialized_SerializersModule_kt_fjigjn = 2;
      staticInitializationFailure(reason);
    }
  }
  function SerializersModuleBuilder() {
    // Inline function 'kotlin.collections.hashMapOf' call
    this.k18_1 = HashMap$HashMap_init_$Create$();
    // Inline function 'kotlin.collections.hashMapOf' call
    this.l18_1 = HashMap$HashMap_init_$Create$();
    // Inline function 'kotlin.collections.hashMapOf' call
    this.m18_1 = HashMap$HashMap_init_$Create$();
    // Inline function 'kotlin.collections.hashMapOf' call
    this.n18_1 = HashMap$HashMap_init_$Create$();
    // Inline function 'kotlin.collections.hashMapOf' call
    this.o18_1 = HashMap$HashMap_init_$Create$();
    this.p18_1 = false;
  }
  protoOf(SerializersModuleBuilder).g18 = function (kClass, serializer) {
    return this.q18(kClass, new ContextualProvider$Argless(serializer));
  };
  protoOf(SerializersModuleBuilder).e18 = function (kClass, provider) {
    return this.q18(kClass, new ContextualProvider$WithTypeArguments(provider));
  };
  protoOf(SerializersModuleBuilder).h18 = function (baseClass, actualClass, actualSerializer) {
    this.r18(baseClass, actualClass, actualSerializer);
  };
  protoOf(SerializersModuleBuilder).i18 = function (baseClass, defaultSerializerProvider) {
    this.s18(baseClass, defaultSerializerProvider, false);
  };
  protoOf(SerializersModuleBuilder).j18 = function (baseClass, defaultDeserializerProvider) {
    this.t18(baseClass, defaultDeserializerProvider, false);
  };
  protoOf(SerializersModuleBuilder).u18 = function (forClass, provider, allowOverwrite) {
    if (!allowOverwrite) {
      var previous = this.k18_1.n2(forClass);
      if (!(previous == null) && !equals(previous, provider)) {
        throw new SerializerAlreadyRegisteredException('Contextual serializer or serializer provider for ' + toString(forClass) + ' already registered in this module');
      }
    }
    // Inline function 'kotlin.collections.set' call
    this.k18_1.v2(forClass, provider);
    if (isInterface_0(forClass))
      this.p18_1 = true;
  };
  protoOf(SerializersModuleBuilder).q18 = function (forClass, provider, allowOverwrite, $super) {
    allowOverwrite = allowOverwrite === VOID ? false : allowOverwrite;
    var tmp;
    if ($super === VOID) {
      this.u18(forClass, provider, allowOverwrite);
      tmp = Unit$instance;
    } else {
      tmp = $super.u18.call(this, forClass, provider, allowOverwrite);
    }
    return tmp;
  };
  protoOf(SerializersModuleBuilder).s18 = function (baseClass, defaultSerializerProvider, allowOverwrite) {
    var previous = this.m18_1.n2(baseClass);
    if (!(previous == null) && !equals(previous, defaultSerializerProvider) && !allowOverwrite) {
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Default serializers provider for ' + toString(baseClass) + ' is already registered: ' + toString(previous));
    }
    // Inline function 'kotlin.collections.set' call
    this.m18_1.v2(baseClass, defaultSerializerProvider);
  };
  protoOf(SerializersModuleBuilder).t18 = function (baseClass, defaultDeserializerProvider, allowOverwrite) {
    var previous = this.o18_1.n2(baseClass);
    if (!(previous == null) && !equals(previous, defaultDeserializerProvider) && !allowOverwrite) {
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Default deserializers provider for ' + toString(baseClass) + ' is already registered: ' + toString(previous));
    }
    // Inline function 'kotlin.collections.set' call
    this.o18_1.v2(baseClass, defaultDeserializerProvider);
  };
  protoOf(SerializersModuleBuilder).v18 = function (baseClass, concreteClass, concreteSerializer, allowOverwrite) {
    var name = concreteSerializer.do().lp();
    // Inline function 'kotlin.collections.getOrPut' call
    var this_0 = this.l18_1;
    var value = this_0.n2(baseClass);
    var tmp;
    if (value == null) {
      // Inline function 'kotlin.collections.hashMapOf' call
      var answer = HashMap$HashMap_init_$Create$();
      this_0.v2(baseClass, answer);
      tmp = answer;
    } else {
      tmp = value;
    }
    var baseClassSerializers = tmp;
    // Inline function 'kotlin.collections.getOrPut' call
    var this_1 = this.n18_1;
    var value_0 = this_1.n2(baseClass);
    var tmp_0;
    if (value_0 == null) {
      // Inline function 'kotlin.collections.hashMapOf' call
      var answer_0 = HashMap$HashMap_init_$Create$();
      this_1.v2(baseClass, answer_0);
      tmp_0 = answer_0;
    } else {
      tmp_0 = value_0;
    }
    var names = tmp_0;
    var previousSerializer = baseClassSerializers.n2(concreteClass);
    if (!(previousSerializer == null) && !equals(previousSerializer, concreteSerializer)) {
      if (allowOverwrite)
        names.w2(previousSerializer.do().lp());
      else
        throw SerializerAlreadyRegisteredException$SerializerAlreadyRegisteredException_init_$Create$(baseClass, concreteClass);
    }
    var previousByName = names.n2(name);
    if (!(previousByName == null) && !equals(previousByName, concreteSerializer)) {
      // Inline function 'kotlin.sequences.find' call
      var tmp0 = asSequence(baseClassSerializers);
      var tmp$ret$7;
      $l$block: {
        // Inline function 'kotlin.sequences.firstOrNull' call
        var _iterator__ex2g4s = tmp0.t();
        while (_iterator__ex2g4s.u()) {
          var element = _iterator__ex2g4s.v();
          if (element.n1() === previousByName) {
            tmp$ret$7 = element;
            break $l$block;
          }
        }
        tmp$ret$7 = null;
      }
      var tmp0_safe_receiver = tmp$ret$7;
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.m1();
      var tmp_1;
      if (tmp1_elvis_lhs == null) {
        // Inline function 'kotlin.error' call
        var message = 'Name ' + name + ' is registered in the module but no Kotlin class is associated with it.';
        throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
      } else {
        tmp_1 = tmp1_elvis_lhs;
      }
      var previousClass = tmp_1;
      if (allowOverwrite)
        baseClassSerializers.w2(previousClass);
      else
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$("Multiple polymorphic serializers in a scope of '" + toString(baseClass) + "' " + ("have the same serial name '" + name + "': " + toString(concreteSerializer) + " for '" + toString(concreteClass) + "' and " + toString(previousByName) + " for '" + toString(previousClass) + "'"));
    }
    // Inline function 'kotlin.collections.set' call
    baseClassSerializers.v2(concreteClass, concreteSerializer);
    // Inline function 'kotlin.collections.set' call
    names.v2(name, concreteSerializer);
  };
  protoOf(SerializersModuleBuilder).r18 = function (baseClass, concreteClass, concreteSerializer, allowOverwrite, $super) {
    allowOverwrite = allowOverwrite === VOID ? false : allowOverwrite;
    var tmp;
    if ($super === VOID) {
      this.v18(baseClass, concreteClass, concreteSerializer, allowOverwrite);
      tmp = Unit$instance;
    } else {
      tmp = $super.v18.call(this, baseClass, concreteClass, concreteSerializer, allowOverwrite);
    }
    return tmp;
  };
  protoOf(SerializersModuleBuilder).rw = function () {
    return new SerialModuleImpl(this.k18_1, this.l18_1, this.m18_1, this.n18_1, this.o18_1, this.p18_1);
  };
  function EmptySerializersModule_0() {
    return get_EmptySerializersModuleLegacyJs();
  }
  function SerializerAlreadyRegisteredException$SerializerAlreadyRegisteredException_init_$Init$(baseClass, concreteClass, $this) {
    SerializerAlreadyRegisteredException.call($this, 'Serializer for ' + toString(concreteClass) + ' already registered in the scope of ' + toString(baseClass));
    return $this;
  }
  function SerializerAlreadyRegisteredException$SerializerAlreadyRegisteredException_init_$Create$(baseClass, concreteClass) {
    var tmp = SerializerAlreadyRegisteredException$SerializerAlreadyRegisteredException_init_$Init$(baseClass, concreteClass, objectCreate(protoOf(SerializerAlreadyRegisteredException)));
    captureStack(tmp, SerializerAlreadyRegisteredException$SerializerAlreadyRegisteredException_init_$Create$);
    return tmp;
  }
  function SerializerAlreadyRegisteredException(msg) {
    IllegalArgumentException$IllegalArgumentException_init_$Init$_0(msg, this);
    captureStack(this, SerializerAlreadyRegisteredException);
  }
  function SerializersModuleCollector$SerializersModuleCollector$contextual$lambda($serializer) {
    return function (it) {
      return $serializer;
    };
  }
  function SerializersModuleCollector() {
  }
  function SerializableWith(serializer) {
    this.w18_1 = serializer;
  }
  protoOf(SerializableWith).equals = function (other) {
    if (!(other instanceof SerializableWith))
      return false;
    var tmp = ensureNotNull(other);
    var tmp0_other_with_cast = tmp instanceof SerializableWith ? tmp : THROW_CCE();
    if (!this.w18_1.equals(tmp0_other_with_cast.w18_1))
      return false;
    return true;
  };
  protoOf(SerializableWith).hashCode = function () {
    return imul(getStringHashCode('serializer'), 127) ^ this.w18_1.hashCode();
  };
  protoOf(SerializableWith).toString = function () {
    return '@kotlinx.serialization.SerializableWith(' + 'serializer=' + toString(this.w18_1) + ')';
  };
  function platformSpecificSerializerNotRegistered(_this__u8e3s4) {
    throw SerializationException$SerializationException_init_$Create$_0(notRegisteredMessage(_this__u8e3s4) + 'To get enum serializer on Kotlin/JS, it should be annotated with @Serializable annotation.');
  }
  function isInterface_0(_this__u8e3s4) {
    return get_isInterfaceHack(_this__u8e3s4);
  }
  function compiledSerializerImpl(_this__u8e3s4) {
    var tmp0_elvis_lhs = constructSerializerForGivenTypeArgs(_this__u8e3s4, []);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      var tmp_0;
      if (_this__u8e3s4 === PrimitiveClasses$getInstance().kb()) {
        tmp_0 = NothingSerializer$getInstance();
      } else {
        // Inline function 'kotlin.js.asDynamic' call
        var tmp1_safe_receiver = get_js(_this__u8e3s4).Companion;
        tmp_0 = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.serializer();
      }
      var tmp_1 = tmp_0;
      tmp = !(tmp_1 == null) && isInterface(tmp_1, KSerializer) ? tmp_1 : null;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function isReferenceArray(rootClass) {
    return rootClass.equals(PrimitiveClasses$getInstance().sb());
  }
  function constructSerializerForGivenTypeArgs(_this__u8e3s4, args) {
    var tmp;
    try {
      // Inline function 'kotlin.reflect.findAssociatedObject' call
      var assocObject = findAssociatedObject(_this__u8e3s4, getKClass(SerializableWith));
      var tmp_0;
      if (!(assocObject == null) && isInterface(assocObject, KSerializer)) {
        tmp_0 = isInterface(assocObject, KSerializer) ? assocObject : THROW_CCE();
      } else {
        if (!(assocObject == null) && isInterface(assocObject, SerializerFactory)) {
          var tmp_1 = assocObject.oz(args.slice());
          tmp_0 = isInterface(tmp_1, KSerializer) ? tmp_1 : THROW_CCE();
        } else {
          tmp_0 = null;
        }
      }
      tmp = tmp_0;
    } catch ($p) {
      var e = $p;
      tmp = null;
    }
    return tmp;
  }
  function createCache(factory) {
    return new createCache$1(factory);
  }
  function createParametrizedCache(factory) {
    return new createParametrizedCache$1(factory);
  }
  function getChecked(_this__u8e3s4, index) {
    if (!(0 <= index ? index <= (_this__u8e3s4.length - 1 | 0) : false))
      throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$('Index ' + index + ' out of bounds ' + get_indices(_this__u8e3s4).toString());
    return _this__u8e3s4[index];
  }
  function getChecked_0(_this__u8e3s4, index) {
    if (!(0 <= index ? index <= (_this__u8e3s4.length - 1 | 0) : false))
      throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$('Index ' + index + ' out of bounds ' + get_indices_0(_this__u8e3s4).toString());
    return _this__u8e3s4[index];
  }
  function toNativeArrayImpl(_this__u8e3s4, eClass) {
    // Inline function 'kotlin.collections.toTypedArray' call
    return copyToArray(_this__u8e3s4);
  }
  function estimateCapacityForHashMap(requiredCapacity) {
    return requiredCapacity;
  }
  function initBuiltins() {
    return mapOf([to(PrimitiveClasses$getInstance().tb(), serializer_0(StringCompanionObject$instance)), to(getKClass(Char), serializer_9(Char$Companion$getInstance())), to(PrimitiveClasses$getInstance().wb(), CharArraySerializer()), to(PrimitiveClasses$getInstance().rb(), serializer_10(DoubleCompanionObject$instance)), to(PrimitiveClasses$getInstance().dc(), DoubleArraySerializer()), to(PrimitiveClasses$getInstance().qb(), serializer_11(FloatCompanionObject$instance)), to(PrimitiveClasses$getInstance().cc(), FloatArraySerializer()), to(PrimitiveClasses$getInstance().pb(), serializer_5(Long$Companion$instance)), to(PrimitiveClasses$getInstance().bc(), LongArraySerializer()), to(getKClass(ULong), serializer_1(ULong$Companion$getInstance())), to(getKClass(ULongArray), ULongArraySerializer()), to(PrimitiveClasses$getInstance().ob(), serializer_6(IntCompanionObject$instance)), to(PrimitiveClasses$getInstance().zb(), IntArraySerializer()), to(getKClass(UInt), serializer_2(UInt$Companion$getInstance())), to(getKClass(UIntArray), UIntArraySerializer()), to(PrimitiveClasses$getInstance().nb(), serializer_8(ShortCompanionObject$instance)), to(PrimitiveClasses$getInstance().yb(), ShortArraySerializer()), to(getKClass(UShort), serializer_4(UShort$Companion$getInstance())), to(getKClass(UShortArray), UShortArraySerializer()), to(PrimitiveClasses$getInstance().mb(), serializer_7(ByteCompanionObject$instance)), to(PrimitiveClasses$getInstance().xb(), ByteArraySerializer()), to(getKClass(UByte), serializer_3(UByte$Companion$getInstance())), to(getKClass(UByteArray), UByteArraySerializer()), to(PrimitiveClasses$getInstance().lb(), serializer_12(BooleanCompanionObject$instance)), to(PrimitiveClasses$getInstance().vb(), BooleanArraySerializer()), to(getKClass(Unit), serializer_13(Unit$instance)), to(PrimitiveClasses$getInstance().kb(), NothingSerializer()), to(getKClass(Duration), serializer_14(Duration$Companion$getInstance())), to(getKClass(Instant), serializer_15(Instant$Companion$getInstance())), to(getKClass(Uuid), serializer_16(Uuid$Companion$getInstance()))]);
  }
  function get_isInterfaceHack(_this__u8e3s4) {
    if (_this__u8e3s4 === PrimitiveClasses$getInstance().kb())
      return false;
    // Inline function 'kotlin.js.asDynamic' call
    var tmp0_safe_receiver = get_js(_this__u8e3s4).$metadata$;
    return (tmp0_safe_receiver == null ? null : tmp0_safe_receiver.kind) == 'interface';
  }
  function createCache$1($factory) {
    this.x18_1 = $factory;
  }
  protoOf(createCache$1).cp = function (key) {
    return this.x18_1(key);
  };
  function createParametrizedCache$1($factory) {
    this.y18_1 = $factory;
  }
  protoOf(createParametrizedCache$1).dp = function (key, types) {
    // Inline function 'kotlin.runCatching' call
    var tmp;
    try {
      // Inline function 'kotlin.Result$Companion.success' call
      var value = this.y18_1(key, types);
      tmp = Result$__init__impl__6qmjmw(value);
    } catch ($p) {
      var tmp_0;
      if ($p instanceof Error) {
        var e = $p;
        // Inline function 'kotlin.Result$Companion.failure' call
        tmp_0 = Result$__init__impl__6qmjmw(createFailure(e));
      } else {
        throw $p;
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  //region block: post-declaration
  protoOf(SerialDescriptorImpl).ep = get_isNullable;
  protoOf(SerialDescriptorImpl).np = get_isInline;
  protoOf(AbstractDecoder).sr = decodeSerializableElement$default;
  protoOf(AbstractDecoder).er = decodeSerializableValue;
  protoOf(AbstractDecoder).vr = decodeSequentially;
  protoOf(AbstractDecoder).xr = decodeCollectionSize;
  protoOf(AbstractEncoder).at = encodeNotNullMark;
  protoOf(AbstractEncoder).bt = beginCollection;
  protoOf(AbstractEncoder).xs = encodeSerializableValue;
  protoOf(AbstractEncoder).zs = encodeNullableSerializableValue;
  protoOf(AbstractEncoder).ct = shouldEncodeElementDefault;
  protoOf(ListLikeDescriptor).ep = get_isNullable;
  protoOf(ListLikeDescriptor).np = get_isInline;
  protoOf(ListLikeDescriptor).pp = get_annotations;
  protoOf(MapLikeDescriptor).ep = get_isNullable;
  protoOf(MapLikeDescriptor).np = get_isInline;
  protoOf(MapLikeDescriptor).pp = get_annotations;
  protoOf(PluginGeneratedSerialDescriptor).ep = get_isNullable;
  protoOf(PluginGeneratedSerialDescriptor).np = get_isInline;
  protoOf(InlinePrimitiveDescriptor$1).ez = typeParametersSerializers;
  protoOf(NothingSerialDescriptor).ep = get_isNullable;
  protoOf(NothingSerialDescriptor).np = get_isInline;
  protoOf(NothingSerialDescriptor).pp = get_annotations;
  protoOf(PrimitiveSerialDescriptor_0).ep = get_isNullable;
  protoOf(PrimitiveSerialDescriptor_0).np = get_isInline;
  protoOf(PrimitiveSerialDescriptor_0).pp = get_annotations;
  protoOf(TaggedDecoder).sr = decodeSerializableElement$default;
  protoOf(TaggedDecoder).er = decodeSerializableValue;
  protoOf(TaggedDecoder).vr = decodeSequentially;
  protoOf(TaggedDecoder).xr = decodeCollectionSize;
  protoOf(TaggedEncoder).bt = beginCollection;
  protoOf(TaggedEncoder).xs = encodeSerializableValue;
  protoOf(TaggedEncoder).zs = encodeNullableSerializableValue;
  protoOf(TaggedEncoder).ct = shouldEncodeElementDefault;
  //endregion
  //region block: init
  properties_initialized_SerializersCache_kt_q8kf25 = 1;
  AbstractDecoder$static_init_state = 1;
  ElementMarker$static_init_state = 1;
  properties_initialized_Platform_common_kt_i7q4ty = 1;
  properties_initialized_PluginHelperInterfaces_kt_ap8in1 = 1;
  properties_initialized_Primitives_kt_6dpii6 = 1;
  NamedValueDecoder$static_init_state = 1;
  TaggedDecoder$static_init_state = 1;
  properties_initialized_Tuples_kt_3vs7ar = 1;
  properties_initialized_SerializersModule_kt_fjigjn = 1;
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = PolymorphicKind$SEALED$getInstance;
  _.$_$.b = PrimitiveKind$STRING$getInstance;
  _.$_$.c = SerialKind$CONTEXTUAL$getInstance;
  _.$_$.d = SerialKind$ENUM$getInstance;
  _.$_$.e = StructureKind$CLASS$getInstance;
  _.$_$.f = StructureKind$LIST$getInstance;
  _.$_$.g = StructureKind$MAP$getInstance;
  _.$_$.h = StructureKind$OBJECT$getInstance;
  _.$_$.i = BooleanSerializer$getInstance;
  _.$_$.j = DoubleSerializer$getInstance;
  _.$_$.k = IntSerializer$getInstance;
  _.$_$.l = LongSerializer$getInstance;
  _.$_$.m = StringSerializer$getInstance;
  _.$_$.n = AbstractDecoder$static_init;
  _.$_$.o = NamedValueDecoder$static_init;
  _.$_$.p = SerializationException$SerializationException_init_$Init$_0;
  _.$_$.q = SerializationException$SerializationException_init_$Create$_0;
  _.$_$.r = UnknownFieldException$UnknownFieldException_init_$Create$;
  _.$_$.s = ListSerializer;
  _.$_$.t = MapSerializer;
  _.$_$.u = get_nullable;
  _.$_$.v = serializer_0;
  _.$_$.w = serializer_4;
  _.$_$.x = serializer_2;
  _.$_$.y = serializer_3;
  _.$_$.z = serializer_1;
  _.$_$.a1 = PolymorphicKind;
  _.$_$.b1 = PrimitiveKind;
  _.$_$.c1 = PrimitiveSerialDescriptor;
  _.$_$.d1 = get_annotations;
  _.$_$.e1 = get_isInline;
  _.$_$.f1 = get_isNullable;
  _.$_$.g1 = SerialDescriptor;
  _.$_$.h1 = SerialKind$ENUM;
  _.$_$.i1 = buildClassSerialDescriptor;
  _.$_$.j1 = buildSerialDescriptor;
  _.$_$.k1 = getContextualDescriptor;
  _.$_$.l1 = AbstractDecoder;
  _.$_$.m1 = AbstractEncoder;
  _.$_$.n1 = CompositeDecoder;
  _.$_$.o1 = CompositeEncoder;
  _.$_$.p1 = Decoder;
  _.$_$.q1 = Encoder;
  _.$_$.r1 = AbstractPolymorphicSerializer;
  _.$_$.s1 = ElementMarker;
  _.$_$.t1 = typeParametersSerializers;
  _.$_$.u1 = GeneratedSerializer;
  _.$_$.v1 = InlinePrimitiveDescriptor;
  _.$_$.w1 = NamedValueDecoder;
  _.$_$.x1 = NamedValueEncoder;
  _.$_$.y1 = PluginGeneratedSerialDescriptor;
  _.$_$.z1 = ReferenceArraySerializer;
  _.$_$.a2 = SerializerFactory;
  _.$_$.b2 = createSimpleEnumSerializer;
  _.$_$.c2 = jsonCachedSerialNames;
  _.$_$.d2 = missingFieldExceptionWithNewMessage;
  _.$_$.e2 = throwMissingFieldException;
  _.$_$.f2 = EmptySerializersModule_0;
  _.$_$.g2 = SerializersModuleBuilder;
  _.$_$.h2 = contextual;
  _.$_$.i2 = SerializersModuleCollector;
  _.$_$.j2 = DeserializationStrategy;
  _.$_$.k2 = KSerializer;
  _.$_$.l2 = MissingFieldException;
  _.$_$.m2 = SerializableWith;
  _.$_$.n2 = SerializationException;
  _.$_$.o2 = SerializationStrategy;
  _.$_$.p2 = findPolymorphicSerializer;
  _.$_$.q2 = findPolymorphicSerializer_0;
  _.$_$.r2 = serializer;
  //endregion
  return _;
}));

//# sourceMappingURL=kotlinx-serialization-kotlinx-serialization-core.js.map
