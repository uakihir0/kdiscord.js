(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js', './kotlinx-coroutines-core.js', './kotlinx-io-kotlinx-io-core.js', './kotlinx-atomicfu.js', './kotlinx-io-kotlinx-io-bytestring.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'), require('./kotlinx-coroutines-core.js'), require('./kotlinx-io-kotlinx-io-core.js'), require('./kotlinx-atomicfu.js'), require('./kotlinx-io-kotlinx-io-bytestring.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-io'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'ktor-ktor-io'.");
    }
    if (typeof globalThis['kotlinx-coroutines-core'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-io'. Its dependency 'kotlinx-coroutines-core' was not found. Please, check whether 'kotlinx-coroutines-core' is loaded prior to 'ktor-ktor-io'.");
    }
    if (typeof globalThis['kotlinx-io-kotlinx-io-core'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-io'. Its dependency 'kotlinx-io-kotlinx-io-core' was not found. Please, check whether 'kotlinx-io-kotlinx-io-core' is loaded prior to 'ktor-ktor-io'.");
    }
    if (typeof globalThis['kotlinx-atomicfu'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-io'. Its dependency 'kotlinx-atomicfu' was not found. Please, check whether 'kotlinx-atomicfu' is loaded prior to 'ktor-ktor-io'.");
    }
    if (typeof globalThis['kotlinx-io-kotlinx-io-bytestring'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-io'. Its dependency 'kotlinx-io-kotlinx-io-bytestring' was not found. Please, check whether 'kotlinx-io-kotlinx-io-bytestring' is loaded prior to 'ktor-ktor-io'.");
    }
    globalThis['ktor-ktor-io'] = factory(typeof globalThis['ktor-ktor-io'] === 'undefined' ? {} : globalThis['ktor-ktor-io'], globalThis['kotlin-kotlin-stdlib'], globalThis['kotlinx-coroutines-core'], globalThis['kotlinx-io-kotlinx-io-core'], globalThis['kotlinx-atomicfu'], globalThis['kotlinx-io-kotlinx-io-bytestring']);
  }
}(function (_, kotlin_kotlin, kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core, kotlin_org_jetbrains_kotlinx_kotlinx_io_core, kotlin_org_jetbrains_kotlinx_atomicfu, kotlin_org_jetbrains_kotlinx_kotlinx_io_bytestring) {
  'use strict';
  //region block: imports
  var Unit$instance = kotlin_kotlin.$_$.d3;
  var staticInitializationFailureWithClassName = kotlin_kotlin.$_$.cc;
  var staticInitializationFailure = kotlin_kotlin.$_$.m9;
  var Result$Companion$instance = kotlin_kotlin.$_$.y2;
  var Result$__init__impl__6qmjmw = kotlin_kotlin.$_$.p;
  var protoOf = kotlin_kotlin.$_$.bc;
  var initMetadataForCompanion = kotlin_kotlin.$_$.db;
  var initMetadataForObject = kotlin_kotlin.$_$.ib;
  var VOID = kotlin_kotlin.$_$.c;
  var toString = kotlin_kotlin.$_$.fh;
  var hashCode = kotlin_kotlin.$_$.bb;
  var equals = kotlin_kotlin.$_$.va;
  var initMetadataForClass = kotlin_kotlin.$_$.cb;
  var createFailure = kotlin_kotlin.$_$.ug;
  var Result = kotlin_kotlin.$_$.cg;
  var initMetadataForInterface = kotlin_kotlin.$_$.gb;
  var toString_0 = kotlin_kotlin.$_$.af;
  var newThrowable = kotlin_kotlin.$_$.xb;
  var stackTraceToString = kotlin_kotlin.$_$.eh;
  var isInterface = kotlin_kotlin.$_$.rb;
  var FunctionAdapter = kotlin_kotlin.$_$.ha;
  var DisposableHandle = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.k1;
  var CoroutineImpl = kotlin_kotlin.$_$.j9;
  var fromInt = kotlin_kotlin.$_$.w9;
  var numberToLong = kotlin_kotlin.$_$.ba;
  var add = kotlin_kotlin.$_$.r9;
  var intercepted = kotlin_kotlin.$_$.u8;
  var CancellableContinuationImpl = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.b1;
  var noWhenBranchMatchedException = kotlin_kotlin.$_$.ch;
  var returnIfSuspended = kotlin_kotlin.$_$.f3;
  var get_COROUTINE_SUSPENDED = kotlin_kotlin.$_$.r8;
  var initMetadataForCoroutine = kotlin_kotlin.$_$.eb;
  var Buffer = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.f;
  var atomic$ref$1 = kotlin_org_jetbrains_kotlinx_atomicfu.$_$.d;
  var CancellationException$CancellationException_init_$Create$ = kotlin_kotlin.$_$.z3;
  var CancellationException = kotlin_kotlin.$_$.q8;
  var CopyableThrowable = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.f1;
  var convertToInt = kotlin_kotlin.$_$.t9;
  var toString_1 = kotlin_kotlin.$_$.fc;
  var IllegalStateException$IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.r4;
  var IllegalStateException = kotlin_kotlin.$_$.zf;
  var IllegalStateException$IllegalStateException_init_$Init$ = kotlin_kotlin.$_$.s4;
  var captureStack = kotlin_kotlin.$_$.la;
  var IOException$IOException_init_$Create$ = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.c;
  var decodeToString = kotlin_org_jetbrains_kotlinx_kotlinx_io_bytestring.$_$.d;
  var replace = kotlin_kotlin.$_$.ce;
  var indexOf = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.i;
  var THROW_CCE = kotlin_kotlin.$_$.eg;
  var get_ONE = kotlin_kotlin.$_$.q9;
  var IllegalArgumentException$IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.n4;
  var EOFException$EOFException_init_$Create$ = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.a;
  var readString = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.n;
  var subtract = kotlin_kotlin.$_$.fa;
  var readByteString = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.l;
  var readString_0 = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.o;
  var constructCallableReference = kotlin_kotlin.$_$.ta;
  var EmptyCoroutineContext$instance = kotlin_kotlin.$_$.i2;
  var launch = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.u1;
  var CoroutineScope = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.j1;
  var startCoroutineCancellable = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.a1;
  var Continuation = kotlin_kotlin.$_$.d9;
  var ensureNotNull = kotlin_kotlin.$_$.vg;
  var get_job = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.t1;
  var Job = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.l1;
  var cancel = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.r1;
  var initMetadataForLambda = kotlin_kotlin.$_$.hb;
  var KFunctionImpl = kotlin_kotlin.$_$.qc;
  var initMetadataForFunctionReference = kotlin_kotlin.$_$.fb;
  var readString_1 = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.m;
  var IOException = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.g;
  var IOException$IOException_init_$Init$ = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.d;
  var Enum = kotlin_kotlin.$_$.vf;
  var ArrayList$ArrayList_init_$Create$ = kotlin_kotlin.$_$.i3;
  var listOf = kotlin_kotlin.$_$.o7;
  var IOException$IOException_init_$Create$_0 = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.e;
  var StringBuilder$StringBuilder_init_$Create$ = kotlin_kotlin.$_$.b4;
  var charSequenceLength = kotlin_kotlin.$_$.qa;
  var readByteArray = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.j;
  var encodeToByteArray = kotlin_kotlin.$_$.kd;
  var writeString = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.p;
  var AutoCloseable = kotlin_kotlin.$_$.of;
  var IOException$IOException_init_$Init$_0 = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.b;
  var Char$__init__impl__fq95zl = kotlin_kotlin.$_$.h;
  var replace_0 = kotlin_kotlin.$_$.de;
  var getStringHashCode = kotlin_kotlin.$_$.ab;
  var charSequenceSubSequence = kotlin_kotlin.$_$.ra;
  var readByteArray_0 = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.k;
  var isCharSequence = kotlin_kotlin.$_$.nb;
  var trim = kotlin_kotlin.$_$.jf;
  var toByte = kotlin_kotlin.$_$.dc;
  var decodeToString_0 = kotlin_kotlin.$_$.id;
  var setOf = kotlin_kotlin.$_$.z7;
  var Dispatchers$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.h;
  var charSequenceGet = kotlin_kotlin.$_$.pa;
  var Char$toInt_impl_972ymf = kotlin_kotlin.$_$.n;
  //endregion
  //region block: pre-declaration
  initMetadataForCompanion(ByteChannel$Slot$Companion);
  initMetadataForInterface(ByteChannel$Slot, 'Slot');
  initMetadataForObject(ByteChannel$Slot$Empty, 'Empty', VOID, VOID, [ByteChannel$Slot]);
  initMetadataForClass(ByteChannel$Slot$Closed, 'Closed', VOID, VOID, [ByteChannel$Slot]);
  function resume() {
    return this.v2c().x8(ByteChannel$Slot$Companion$getInstance().s2c_1);
  }
  function resume_0(throwable) {
    var tmp = this.v2c();
    var tmp_0;
    if (throwable == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.Result$Companion.failure' call
      var tmp$ret$0 = Result$__init__impl__6qmjmw(createFailure(throwable));
      tmp_0 = new Result(tmp$ret$0);
    }
    var tmp1_elvis_lhs = tmp_0;
    return tmp.x8(tmp1_elvis_lhs == null ? ByteChannel$Slot$Companion$getInstance().s2c_1 : tmp1_elvis_lhs.km_1);
  }
  initMetadataForInterface(ByteChannel$Slot$Task, 'Task', VOID, VOID, [ByteChannel$Slot]);
  initMetadataForClass(ByteChannel$Slot$Read, 'Read', VOID, VOID, [ByteChannel$Slot$Task]);
  initMetadataForClass(ByteChannel$Slot$Write, 'Write', VOID, VOID, [ByteChannel$Slot$Task]);
  initMetadataForClass(ByteChannel$sam$kotlinx_coroutines_DisposableHandle$0, 'sam$kotlinx_coroutines_DisposableHandle$0', VOID, VOID, [DisposableHandle, FunctionAdapter]);
  initMetadataForCoroutine(ByteChannel$$awaitContentCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(ByteChannel$$flushCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(ByteChannel$$flushAndCloseCOROUTINE$, CoroutineImpl);
  function awaitContent$default(min, $completion, $super) {
    min = min === VOID ? 1 : min;
    return $super === VOID ? this.e2f(min, $completion) : $super.e2f.call(this, min, $completion);
  }
  initMetadataForInterface(ByteReadChannel_1, 'ByteReadChannel', VOID, VOID, VOID, [1]);
  function get_autoFlush() {
    return false;
  }
  initMetadataForInterface(ByteWriteChannel, 'ByteWriteChannel', VOID, VOID, VOID, [0]);
  initMetadataForClass(ByteChannel, 'ByteChannel', ByteChannel, VOID, [ByteReadChannel_1, ByteWriteChannel], [1, 0]);
  initMetadataForClass(ConcurrentIOException, 'ConcurrentIOException', VOID, IllegalStateException);
  initMetadataForCoroutine(ByteChannelScanner$$findNextCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(ByteChannelScanner$$advanceToNextPotentialMatchCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(ByteChannelScanner$$checkFullMatchCOROUTINE$, CoroutineImpl);
  initMetadataForClass(ByteChannelScanner, 'ByteChannelScanner', VOID, VOID, VOID, [1, 0]);
  initMetadataForClass(ByteReadChannel$Companion$Empty$1, VOID, VOID, VOID, [ByteReadChannel_1], [1]);
  initMetadataForCompanion(ByteReadChannel$Companion);
  initMetadataForCoroutine($readBufferCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($toByteArrayCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($copyToCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($discardCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($copyToCOROUTINE$_0, CoroutineImpl);
  initMetadataForCoroutine($readAvailableCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($skipIfFoundCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($readPacketCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($peekCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($internalReadLineToCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($internalReadLineTo$discardCrlfOrCrCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($flushIfNeededCOROUTINE$, CoroutineImpl);
  initMetadataForClass(WriterJob, 'WriterJob');
  initMetadataForClass(WriterScope, 'WriterScope', VOID, VOID, [CoroutineScope]);
  initMetadataForClass(NO_CALLBACK$1, VOID, VOID, VOID, [Continuation]);
  initMetadataForLambda(writer$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForFunctionReference(ByteWriteChannel$flushAndClose$ref_0, KFunctionImpl, VOID, [0]);
  initMetadataForCoroutine($writePacketCOROUTINE$, CoroutineImpl);
  initMetadataForCompanion(CloseToken$Companion);
  initMetadataForClass(CloseToken, 'CloseToken');
  initMetadataForCoroutine(CountedByteReadChannel$$awaitContentCOROUTINE$, CoroutineImpl);
  initMetadataForClass(CountedByteReadChannel, 'CountedByteReadChannel', VOID, VOID, [ByteReadChannel_1], [1]);
  initMetadataForClass(ClosedByteChannelException, 'ClosedByteChannelException', ClosedByteChannelException, IOException);
  initMetadataForClass(ClosedReadChannelException, 'ClosedReadChannelException', ClosedReadChannelException, ClosedByteChannelException);
  initMetadataForClass(ClosedWriteChannelException, 'ClosedWriteChannelException', ClosedWriteChannelException, ClosedByteChannelException);
  initMetadataForClass(LineEnding, 'LineEnding', VOID, Enum);
  initMetadataForCompanion(LineEndingMode$Companion);
  initMetadataForClass(LineEndingMode, 'LineEndingMode');
  initMetadataForClass(SourceByteReadChannel, 'SourceByteReadChannel', VOID, VOID, [ByteReadChannel_1], [1]);
  initMetadataForClass(MalformedInputException, 'MalformedInputException', VOID, IOException);
  initMetadataForClass(TooLongLineException, 'TooLongLineException', VOID, MalformedInputException);
  function close() {
    this.n1v();
  }
  initMetadataForInterface(ObjectPool, 'ObjectPool', VOID, VOID, [AutoCloseable]);
  initMetadataForClass(DefaultPool, 'DefaultPool', VOID, VOID, [ObjectPool]);
  initMetadataForClass(ByteArrayPool$1, VOID, VOID, DefaultPool);
  initMetadataForClass(NoPoolImpl, 'NoPoolImpl', VOID, VOID, [ObjectPool]);
  initMetadataForCompanion(Charset$Companion);
  initMetadataForClass(Charset, 'Charset');
  initMetadataForObject(Charsets, 'Charsets');
  initMetadataForClass(CharsetDecoder, 'CharsetDecoder');
  initMetadataForClass(CharsetEncoder, 'CharsetEncoder');
  initMetadataForClass(CharsetImpl, 'CharsetImpl', VOID, Charset);
  initMetadataForClass(CharsetEncoderImpl, 'CharsetEncoderImpl', VOID, CharsetEncoder);
  initMetadataForClass(CharsetDecoderImpl, 'CharsetDecoderImpl', VOID, CharsetDecoder);
  initMetadataForClass(toKtor$1);
  initMetadataForClass(TextDecoderFallback, 'TextDecoderFallback');
  //endregion
  var ByteChannel$Slot$Companion$instance;
  function ByteChannel$Slot$Companion$getInstance() {
    ByteChannel$Slot$static_init();
    return ByteChannel$Slot$Companion$instance;
  }
  var ByteChannel$Slot$Empty$instance;
  var ByteChannel$Slot$static_init_state;
  function ByteChannel$Slot$static_init() {
    var state = ByteChannel$Slot$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ByteChannel$Slot);
    }
    ByteChannel$Slot$static_init_state = 0;
    try {
      if (ByteChannel$Slot$Companion$instance == null)
        new ByteChannel$Slot$Companion();
    } catch ($p) {
      var reason = $p;
      ByteChannel$Slot$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function ByteChannel$Slot$Companion() {
    ByteChannel$Slot$Companion$instance = this;
    this.r2c_1 = new ByteChannel$Slot$Closed(null);
    // Inline function 'kotlin.Result$Companion.success' call
    this.s2c_1 = Result$__init__impl__6qmjmw(Unit$instance);
  }
  function ByteChannel$Slot$Empty() {
  }
  protoOf(ByteChannel$Slot$Empty).toString = function () {
    return 'Empty';
  };
  protoOf(ByteChannel$Slot$Empty).hashCode = function () {
    return -231472095;
  };
  protoOf(ByteChannel$Slot$Empty).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof ByteChannel$Slot$Empty))
      return false;
    return true;
  };
  function ByteChannel$Slot$Closed(cause) {
    this.t2c_1 = cause;
  }
  protoOf(ByteChannel$Slot$Closed).toString = function () {
    return 'Closed(' + 'cause=' + toString(this.t2c_1) + ')';
  };
  protoOf(ByteChannel$Slot$Closed).hashCode = function () {
    return this.t2c_1 == null ? 0 : hashCode(this.t2c_1);
  };
  protoOf(ByteChannel$Slot$Closed).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof ByteChannel$Slot$Closed))
      return false;
    if (!equals(this.t2c_1, other.t2c_1))
      return false;
    return true;
  };
  function ByteChannel$Slot$Task() {
  }
  function ByteChannel$Slot$Read(continuation) {
    this.z2c_1 = continuation;
    this.a2d_1 = null;
    if (get_DEVELOPMENT_MODE()) {
      // Inline function 'kotlin.also' call
      var this_0 = newThrowable('ReadTask 0x' + toString_0(hashCode(this.z2c_1), 16));
      stackTraceToString(this_0);
      this.a2d_1 = this_0;
    }
  }
  protoOf(ByteChannel$Slot$Read).v2c = function () {
    return this.z2c_1;
  };
  protoOf(ByteChannel$Slot$Read).u2c = function () {
    return this.a2d_1;
  };
  protoOf(ByteChannel$Slot$Read).w2c = function () {
    return 'read';
  };
  function ByteChannel$Slot$Write(continuation) {
    this.b2d_1 = continuation;
    this.c2d_1 = null;
    if (get_DEVELOPMENT_MODE()) {
      // Inline function 'kotlin.also' call
      var this_0 = newThrowable('WriteTask 0x' + toString_0(hashCode(this.b2d_1), 16));
      stackTraceToString(this_0);
      this.c2d_1 = this_0;
    }
  }
  protoOf(ByteChannel$Slot$Write).v2c = function () {
    return this.b2d_1;
  };
  protoOf(ByteChannel$Slot$Write).u2c = function () {
    return this.c2d_1;
  };
  protoOf(ByteChannel$Slot$Write).w2c = function () {
    return 'write';
  };
  function ByteChannel$rethrowCloseCauseIfNeeded($this) {
    var tmp0_safe_receiver = $this.m2d();
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      throw tmp0_safe_receiver;
    }
  }
  function ByteChannel$moveFlushToReadBuffer($this) {
    // Inline function 'io.ktor.utils.io.locks.synchronized' call
    $this.g2d_1;
    $this.e2d_1.j1p($this.i2d_1);
    $this.f2d_1 = 0;
    // Inline function 'io.ktor.utils.io.ByteChannel.resumeSlot' call
    var current = $this.h2d_1.kotlinx$atomicfu$value;
    var tmp;
    if (current instanceof ByteChannel$Slot$Write) {
      tmp = $this.h2d_1.atomicfu$compareAndSet(current, ByteChannel$Slot$Empty$instance);
    } else {
      tmp = false;
    }
    if (tmp) {
      current.x2c();
    }
  }
  function ByteChannel$closeSlot($this, cause) {
    var closeContinuation = !(cause == null) ? new ByteChannel$Slot$Closed(cause) : ByteChannel$Slot$Companion$getInstance().r2c_1;
    var continuation = $this.h2d_1.atomicfu$getAndSet(closeContinuation);
    if (isInterface(continuation, ByteChannel$Slot$Task)) {
      continuation.y2c(cause);
    }
    var tmp0_safe_receiver = $this.l2d_1.atomicfu$getAndSet(null);
    if (tmp0_safe_receiver == null)
      null;
    else
      tmp0_safe_receiver(cause);
  }
  function ByteChannel$Slot() {
  }
  function ByteChannel$sam$kotlinx_coroutines_DisposableHandle$0(function_0) {
    this.n2d_1 = function_0;
  }
  protoOf(ByteChannel$sam$kotlinx_coroutines_DisposableHandle$0).n1v = function () {
    return this.n2d_1();
  };
  protoOf(ByteChannel$sam$kotlinx_coroutines_DisposableHandle$0).d3 = function () {
    return this.n2d_1;
  };
  protoOf(ByteChannel$sam$kotlinx_coroutines_DisposableHandle$0).equals = function (other) {
    var tmp;
    if (!(other == null) && isInterface(other, DisposableHandle)) {
      var tmp_0;
      if (!(other == null) && isInterface(other, FunctionAdapter)) {
        tmp_0 = equals(this.d3(), other.d3());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(ByteChannel$sam$kotlinx_coroutines_DisposableHandle$0).hashCode = function () {
    return hashCode(this.d3());
  };
  function ByteChannel$ByteChannel$invokeOnClose$lambda() {
    return Unit$instance;
  }
  function ByteChannel$ByteChannel$invokeOnClose$lambda_0() {
    return Unit$instance;
  }
  function ByteChannel$ByteChannel$invokeOnClose$lambda_1(this$0, $handler) {
    return function () {
      this$0.l2d_1.atomicfu$compareAndSet($handler, null);
      return Unit$instance;
    };
  }
  function ByteChannel$$awaitContentCOROUTINE$(_this__u8e3s4, min, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.w2d_1 = _this__u8e3s4;
    this.x2d_1 = min;
  }
  protoOf(ByteChannel$$awaitContentCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 4;
            ByteChannel$rethrowCloseCauseIfNeeded(this.w2d_1);
            if (this.w2d_1.i2d_1.e1() >= fromInt(this.x2d_1))
              return true;
            this.y2d_1 = this.w2d_1;
            this.m8_1 = 1;
            continue $sm;
          case 1:
            if (!(add(numberToLong(this.w2d_1.f2d_1), this.w2d_1.i2d_1.e1()) < fromInt(this.x2d_1) && this.w2d_1.k2d_1.kotlinx$atomicfu$value == null)) {
              this.m8_1 = 3;
              continue $sm;
            }

            this.m8_1 = 2;
            var cancellable = new CancellableContinuationImpl(intercepted(this), 1);
            cancellable.q1w();
            var tmp0 = this.y2d_1;
            var tmp2 = new ByteChannel$Slot$Read(cancellable);
            l$ret$1: do {
              var previous = tmp0.h2d_1.kotlinx$atomicfu$value;
              if (!(previous instanceof ByteChannel$Slot$Closed)) {
                if (!tmp0.h2d_1.atomicfu$compareAndSet(previous, tmp2)) {
                  tmp2.x2c();
                  break l$ret$1;
                }
              }
              if (previous instanceof ByteChannel$Slot$Read) {
                previous.y2c(new ConcurrentIOException(tmp2.w2c(), previous.u2c()));
              } else {
                if (isInterface(previous, ByteChannel$Slot$Task)) {
                  previous.x2c();
                } else {
                  if (previous instanceof ByteChannel$Slot$Closed) {
                    tmp2.y2c(previous.t2c_1);
                    break l$ret$1;
                  } else {
                    if (!equals(previous, ByteChannel$Slot$Empty$instance)) {
                      noWhenBranchMatchedException();
                    }
                  }
                }
              }
              if (!(add(numberToLong(this.w2d_1.f2d_1), this.w2d_1.i2d_1.e1()) < fromInt(this.x2d_1) && this.w2d_1.k2d_1.kotlinx$atomicfu$value == null)) {
                var current = tmp0.h2d_1.kotlinx$atomicfu$value;
                var tmp_0;
                if (current instanceof ByteChannel$Slot$Read) {
                  tmp_0 = tmp0.h2d_1.atomicfu$compareAndSet(current, ByteChannel$Slot$Empty$instance);
                } else {
                  tmp_0 = false;
                }
                if (tmp_0) {
                  current.x2c();
                }
              }
            }
             while (false);
            suspendResult = returnIfSuspended(cancellable.w1t(), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.m8_1 = 1;
            continue $sm;
          case 3:
            ByteChannel$rethrowCloseCauseIfNeeded(this.w2d_1);
            if (this.w2d_1.i2d_1.e1() < 1048576n) {
              ByteChannel$moveFlushToReadBuffer(this.w2d_1);
            }

            return this.w2d_1.i2d_1.e1() >= fromInt(this.x2d_1);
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
  function ByteChannel$$flushCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.h2e_1 = _this__u8e3s4;
  }
  protoOf(ByteChannel$$flushCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 4;
            ByteChannel$rethrowCloseCauseIfNeeded(this.h2e_1);
            this.h2e_1.j2e();
            if (this.h2e_1.k2e())
              return Unit$instance;
            this.i2e_1 = this.h2e_1;
            this.m8_1 = 1;
            continue $sm;
          case 1:
            if (!(!this.h2e_1.k2e() && this.h2e_1.k2d_1.kotlinx$atomicfu$value == null)) {
              this.m8_1 = 3;
              continue $sm;
            }

            this.m8_1 = 2;
            var cancellable = new CancellableContinuationImpl(intercepted(this), 1);
            cancellable.q1w();
            var tmp0 = this.i2e_1;
            var tmp2 = new ByteChannel$Slot$Write(cancellable);
            l$ret$1: do {
              var previous = tmp0.h2d_1.kotlinx$atomicfu$value;
              if (!(previous instanceof ByteChannel$Slot$Closed)) {
                if (!tmp0.h2d_1.atomicfu$compareAndSet(previous, tmp2)) {
                  tmp2.x2c();
                  break l$ret$1;
                }
              }
              if (previous instanceof ByteChannel$Slot$Write) {
                previous.y2c(new ConcurrentIOException(tmp2.w2c(), previous.u2c()));
              } else {
                if (isInterface(previous, ByteChannel$Slot$Task)) {
                  previous.x2c();
                } else {
                  if (previous instanceof ByteChannel$Slot$Closed) {
                    tmp2.y2c(previous.t2c_1);
                    break l$ret$1;
                  } else {
                    if (!equals(previous, ByteChannel$Slot$Empty$instance)) {
                      noWhenBranchMatchedException();
                    }
                  }
                }
              }
              if (!(!this.h2e_1.k2e() && this.h2e_1.k2d_1.kotlinx$atomicfu$value == null)) {
                var current = tmp0.h2d_1.kotlinx$atomicfu$value;
                var tmp_0;
                if (current instanceof ByteChannel$Slot$Write) {
                  tmp_0 = tmp0.h2d_1.atomicfu$compareAndSet(current, ByteChannel$Slot$Empty$instance);
                } else {
                  tmp_0 = false;
                }
                if (tmp_0) {
                  current.x2c();
                }
              }
            }
             while (false);
            suspendResult = returnIfSuspended(cancellable.w1t(), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.m8_1 = 1;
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
  function ByteChannel$$flushAndCloseCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.t2e_1 = _this__u8e3s4;
  }
  protoOf(ByteChannel$$flushAndCloseCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 4;
            var this_0 = this.t2e_1;
            this.n8_1 = 2;
            this.v2e_1 = Result$Companion$instance;
            this.m8_1 = 1;
            suspendResult = this_0.w2e(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            this.v2e_1;
            this.u2e_1 = Result$__init__impl__6qmjmw(Unit$instance);
            this.n8_1 = 4;
            this.m8_1 = 3;
            continue $sm;
          case 2:
            this.n8_1 = 4;
            if (this.p8_1 instanceof Error) {
              var e = this.p8_1;
              this.u2e_1 = Result$__init__impl__6qmjmw(createFailure(e));
              this.m8_1 = 3;
              continue $sm;
            } else {
              throw this.p8_1;
            }

          case 3:
            this.n8_1 = 4;
            if (!this.t2e_1.k2d_1.atomicfu$compareAndSet(null, get_CLOSED()))
              return Unit$instance;
            ByteChannel$closeSlot(this.t2e_1, null);
            return Unit$instance;
          case 4:
            throw this.p8_1;
        }
      } catch ($p) {
        var e_0 = $p;
        if (this.n8_1 === 4) {
          throw e_0;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e_0;
        }
      }
     while (true);
  };
  function ByteChannel(autoFlush) {
    autoFlush = autoFlush === VOID ? false : autoFlush;
    this.d2d_1 = autoFlush;
    this.e2d_1 = new Buffer();
    this.f2d_1 = 0;
    this.g2d_1 = new Object();
    this.h2d_1 = atomic$ref$1(ByteChannel$Slot$Empty$instance);
    this.i2d_1 = new Buffer();
    this.j2d_1 = new Buffer();
    this.k2d_1 = atomic$ref$1(null);
    this.l2d_1 = atomic$ref$1(null);
  }
  protoOf(ByteChannel).x2e = function () {
    return this.d2d_1;
  };
  protoOf(ByteChannel).k2e = function () {
    return this.f2d_1 < 1048576;
  };
  protoOf(ByteChannel).y2e = function () {
    var tmp0_safe_receiver = this.k2d_1.kotlinx$atomicfu$value;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'io.ktor.utils.io.CloseToken$Companion.throwOrNull' call
      // Inline function 'io.ktor.utils.io.CloseToken$Companion.wrapCause' call
      var tmp0_subject = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver);
      var tmp;
      if (tmp0_subject == null) {
        tmp = null;
      } else {
        if (isInterface(tmp0_subject, CopyableThrowable)) {
          tmp = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver).c1z();
        } else {
          if (tmp0_subject instanceof CancellationException) {
            tmp = CancellationException$CancellationException_init_$Create$(CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver).message, CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver));
          } else {
            var p0 = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver);
            tmp = new ClosedReadChannelException(p0);
          }
        }
      }
      var tmp0_safe_receiver_0 = tmp;
      if (tmp0_safe_receiver_0 != null) {
        // Inline function 'kotlin.let' call
        throw tmp0_safe_receiver_0;
      }
    }
    if (this.i2d_1.g1o()) {
      ByteChannel$moveFlushToReadBuffer(this);
    }
    return this.i2d_1;
  };
  protoOf(ByteChannel).z2e = function () {
    if (this.a2f()) {
      var tmp0_safe_receiver = this.k2d_1.kotlinx$atomicfu$value;
      var tmp;
      if (tmp0_safe_receiver == null) {
        tmp = null;
      } else {
        // Inline function 'io.ktor.utils.io.CloseToken$Companion.throwOrNull' call
        // Inline function 'io.ktor.utils.io.CloseToken$Companion.wrapCause' call
        var tmp0_subject = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver);
        var tmp_0;
        if (tmp0_subject == null) {
          tmp_0 = null;
        } else {
          if (isInterface(tmp0_subject, CopyableThrowable)) {
            tmp_0 = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver).c1z();
          } else {
            if (tmp0_subject instanceof CancellationException) {
              tmp_0 = CancellationException$CancellationException_init_$Create$(CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver).message, CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver));
            } else {
              var p0 = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver);
              tmp_0 = new ClosedWriteChannelException(p0);
            }
          }
        }
        var tmp0_safe_receiver_0 = tmp_0;
        var tmp_1;
        if (tmp0_safe_receiver_0 == null) {
          tmp_1 = null;
        } else {
          // Inline function 'kotlin.let' call
          throw tmp0_safe_receiver_0;
        }
        tmp = tmp_1;
      }
      if (tmp == null)
        throw new ClosedWriteChannelException();
    }
    return this.j2d_1;
  };
  protoOf(ByteChannel).m2d = function () {
    var tmp0_safe_receiver = this.k2d_1.kotlinx$atomicfu$value;
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'io.ktor.utils.io.CloseToken$Companion.wrapCause' call
      var tmp0_subject = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver);
      var tmp_0;
      if (tmp0_subject == null) {
        tmp_0 = null;
      } else {
        if (isInterface(tmp0_subject, CopyableThrowable)) {
          tmp_0 = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver).c1z();
        } else {
          if (tmp0_subject instanceof CancellationException) {
            tmp_0 = CancellationException$CancellationException_init_$Create$(CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver).message, CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver));
          } else {
            var p0 = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver);
            tmp_0 = new ClosedByteChannelException(p0);
          }
        }
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  protoOf(ByteChannel).a2f = function () {
    return !(this.k2d_1.kotlinx$atomicfu$value == null);
  };
  protoOf(ByteChannel).b2f = function () {
    var tmp;
    var tmp0_safe_receiver = this.k2d_1.kotlinx$atomicfu$value;
    if ((tmp0_safe_receiver == null ? null : tmp0_safe_receiver.d2f()) === true) {
      tmp = true;
    } else {
      tmp = (this.a2f() && this.f2d_1 === 0 && this.i2d_1.g1o());
    }
    return tmp;
  };
  protoOf(ByteChannel).e2f = function (min, $completion) {
    return (new ByteChannel$$awaitContentCOROUTINE$(this, min, $completion)).u8();
  };
  protoOf(ByteChannel).w2e = function ($completion) {
    return (new ByteChannel$$flushCOROUTINE$(this, $completion)).u8();
  };
  protoOf(ByteChannel).j2e = function () {
    if (this.j2d_1.g1o())
      return Unit$instance;
    // Inline function 'io.ktor.utils.io.locks.synchronized' call
    this.g2d_1;
    var count = convertToInt(this.j2d_1.e1());
    this.e2d_1.y1p(this.j2d_1);
    this.f2d_1 = this.f2d_1 + count | 0;
    // Inline function 'io.ktor.utils.io.ByteChannel.resumeSlot' call
    var current = this.h2d_1.kotlinx$atomicfu$value;
    var tmp;
    if (current instanceof ByteChannel$Slot$Read) {
      tmp = this.h2d_1.atomicfu$compareAndSet(current, ByteChannel$Slot$Empty$instance);
    } else {
      tmp = false;
    }
    if (tmp) {
      current.x2c();
    }
  };
  protoOf(ByteChannel).x3 = function () {
    this.j2e();
    if (!this.k2d_1.atomicfu$compareAndSet(null, get_CLOSED()))
      return Unit$instance;
    ByteChannel$closeSlot(this, null);
  };
  protoOf(ByteChannel).g2f = function ($completion) {
    return (new ByteChannel$$flushAndCloseCOROUTINE$(this, $completion)).u8();
  };
  protoOf(ByteChannel).h2f = function (cause) {
    if (!(this.k2d_1.kotlinx$atomicfu$value == null))
      return Unit$instance;
    var closedToken = new CloseToken(cause);
    this.k2d_1.atomicfu$compareAndSet(null, closedToken);
    // Inline function 'io.ktor.utils.io.CloseToken$Companion.wrapCause' call
    var tmp0_subject = CloseToken$access$_get_origin__2c8fum(closedToken);
    var tmp;
    if (tmp0_subject == null) {
      tmp = null;
    } else {
      if (isInterface(tmp0_subject, CopyableThrowable)) {
        tmp = CloseToken$access$_get_origin__2c8fum(closedToken).c1z();
      } else {
        if (tmp0_subject instanceof CancellationException) {
          tmp = CancellationException$CancellationException_init_$Create$(CloseToken$access$_get_origin__2c8fum(closedToken).message, CloseToken$access$_get_origin__2c8fum(closedToken));
        } else {
          var p0 = CloseToken$access$_get_origin__2c8fum(closedToken);
          tmp = new ClosedByteChannelException(p0);
        }
      }
    }
    var wrappedCause = tmp;
    ByteChannel$closeSlot(this, wrappedCause);
  };
  protoOf(ByteChannel).i2f = function (handler) {
    var existingCause = this.k2d_1.kotlinx$atomicfu$value;
    if (!(existingCause == null)) {
      // Inline function 'io.ktor.utils.io.CloseToken$Companion.wrapCause' call
      var tmp0_subject = CloseToken$access$_get_origin__2c8fum(existingCause);
      var tmp;
      if (tmp0_subject == null) {
        tmp = null;
      } else {
        if (isInterface(tmp0_subject, CopyableThrowable)) {
          tmp = CloseToken$access$_get_origin__2c8fum(existingCause).c1z();
        } else {
          if (tmp0_subject instanceof CancellationException) {
            tmp = CancellationException$CancellationException_init_$Create$(CloseToken$access$_get_origin__2c8fum(existingCause).message, CloseToken$access$_get_origin__2c8fum(existingCause));
          } else {
            var p0 = CloseToken$access$_get_origin__2c8fum(existingCause);
            tmp = new ClosedByteChannelException(p0);
          }
        }
      }
      handler(tmp);
      var tmp_0 = ByteChannel$ByteChannel$invokeOnClose$lambda;
      return new ByteChannel$sam$kotlinx_coroutines_DisposableHandle$0(tmp_0);
    }
    if (!this.l2d_1.atomicfu$compareAndSet(null, handler)) {
      // Inline function 'kotlin.error' call
      var message = 'Only one invokeOnClose handler is supported per channel';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString_1(message));
    }
    var cause = this.k2d_1.kotlinx$atomicfu$value;
    if (!(cause == null) && this.l2d_1.atomicfu$compareAndSet(handler, null)) {
      // Inline function 'io.ktor.utils.io.CloseToken$Companion.wrapCause' call
      var tmp0_subject_0 = CloseToken$access$_get_origin__2c8fum(cause);
      var tmp_1;
      if (tmp0_subject_0 == null) {
        tmp_1 = null;
      } else {
        if (isInterface(tmp0_subject_0, CopyableThrowable)) {
          tmp_1 = CloseToken$access$_get_origin__2c8fum(cause).c1z();
        } else {
          if (tmp0_subject_0 instanceof CancellationException) {
            tmp_1 = CancellationException$CancellationException_init_$Create$(CloseToken$access$_get_origin__2c8fum(cause).message, CloseToken$access$_get_origin__2c8fum(cause));
          } else {
            var p0_0 = CloseToken$access$_get_origin__2c8fum(cause);
            tmp_1 = new ClosedByteChannelException(p0_0);
          }
        }
      }
      handler(tmp_1);
      var tmp_2 = ByteChannel$ByteChannel$invokeOnClose$lambda_0;
      return new ByteChannel$sam$kotlinx_coroutines_DisposableHandle$0(tmp_2);
    }
    var tmp_3 = ByteChannel$ByteChannel$invokeOnClose$lambda_1(this, handler);
    return new ByteChannel$sam$kotlinx_coroutines_DisposableHandle$0(tmp_3);
  };
  protoOf(ByteChannel).toString = function () {
    return 'ByteChannel[' + hashCode(this) + ']';
  };
  function ConcurrentIOException(taskName, cause) {
    cause = cause === VOID ? null : cause;
    IllegalStateException$IllegalStateException_init_$Init$('Concurrent ' + taskName + ' attempts', cause, this);
    captureStack(this, ConcurrentIOException);
  }
  function ByteReadChannel(content, offset, length) {
    offset = offset === VOID ? 0 : offset;
    length = length === VOID ? content.length : length;
    // Inline function 'kotlin.also' call
    var this_0 = new Buffer();
    this_0.p1p(content, offset, offset + length | 0);
    var source = this_0;
    return ByteReadChannel_0(source);
  }
  function ByteReadChannel_0(source) {
    return new SourceByteReadChannel(source);
  }
  function ByteChannelScanner$buildPartialMatchTable($this) {
    var table = new Int32Array($this.k2f_1.e1());
    var j = 0;
    var inductionVariable = 1;
    var last = $this.k2f_1.e1();
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        while (j > 0 && !($this.k2f_1.d1(i) === $this.k2f_1.d1(j))) {
          j = table[j - 1 | 0];
        }
        if ($this.k2f_1.d1(i) === $this.k2f_1.d1(j)) {
          j = j + 1 | 0;
        }
        table[i] = j;
      }
       while (inductionVariable < last);
    return table;
  }
  function ByteChannelScanner$advanceToNextPotentialMatch($this, $completion) {
    return (new ByteChannelScanner$$advanceToNextPotentialMatchCOROUTINE$($this, $completion)).u8();
  }
  function ByteChannelScanner$checkFullMatch($this, $completion) {
    return (new ByteChannelScanner$$checkFullMatchCOROUTINE$($this, $completion)).u8();
  }
  function ByteChannelScanner$checkBounds($this, extra) {
    if (add($this.q2f_1, extra) > $this.m2f_1) {
      throw IOException$IOException_init_$Create$('Limit of ' + $this.m2f_1.toString() + ' bytes exceeded ' + ('while searching for "' + ByteChannelScanner$toSingleLineString($this, $this.k2f_1) + '"'));
    }
  }
  function ByteChannelScanner$toSingleLineString($this, $receiver) {
    return replace(decodeToString($receiver), '\n', '\\n');
  }
  function ByteChannelScanner$$findNextCOROUTINE$(_this__u8e3s4, ignoreMissing, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.v2g_1 = _this__u8e3s4;
    this.w2g_1 = ignoreMissing;
  }
  protoOf(ByteChannelScanner$$findNextCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 9;
            this.v2g_1.q2f_1 = 0n;
            this.m8_1 = 1;
            continue $sm;
          case 1:
            if (!this.v2g_1.n2f_1.g1o()) {
              this.x2g_1 = true;
              this.m8_1 = 3;
              continue $sm;
            } else {
              this.m8_1 = 2;
              suspendResult = this.v2g_1.j2f_1.f2f(VOID, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 2:
            this.x2g_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 3:
            if (!this.x2g_1) {
              this.m8_1 = 7;
              continue $sm;
            }

            this.m8_1 = 4;
            suspendResult = ByteChannelScanner$advanceToNextPotentialMatch(this.v2g_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 4:
            this.m8_1 = 5;
            suspendResult = ByteChannelScanner$checkFullMatch(this.v2g_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 5:
            if (suspendResult) {
              return this.v2g_1.q2f_1;
            } else {
              this.m8_1 = 6;
              continue $sm;
            }

          case 6:
            this.m8_1 = 1;
            continue $sm;
          case 7:
            if (!this.w2g_1) {
              throw IOException$IOException_init_$Create$('Expected "' + ByteChannelScanner$toSingleLineString(this.v2g_1, this.v2g_1.k2f_1) + '" but encountered end of input');
            }

            this.v2g_1.q2f_1 = add(this.v2g_1.q2f_1, this.v2g_1.p2f_1.j1p(this.v2g_1.l2f_1.z2e()));
            this.m8_1 = 8;
            suspendResult = this.v2g_1.l2f_1.w2e(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 8:
            return this.v2g_1.q2f_1;
          case 9:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 9) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  function ByteChannelScanner$$advanceToNextPotentialMatchCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.a2g_1 = _this__u8e3s4;
  }
  protoOf(ByteChannelScanner$$advanceToNextPotentialMatchCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 8;
            this.m8_1 = 1;
            continue $sm;
          case 1:
            if (!this.a2g_1.n2f_1.g1o()) {
              this.b2g_1 = true;
              this.m8_1 = 3;
              continue $sm;
            } else {
              this.m8_1 = 2;
              suspendResult = this.a2g_1.j2f_1.f2f(VOID, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 2:
            this.b2g_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 3:
            if (!this.b2g_1) {
              this.m8_1 = 7;
              continue $sm;
            }

            var nextMatch = indexOf(this.a2g_1.n2f_1, this.a2g_1.k2f_1.d1(0));
            if (nextMatch === -1n) {
              var tmp_0 = this.a2g_1.n2f_1;
              ByteChannelScanner$checkBounds(this.a2g_1, (tmp_0 instanceof Buffer ? tmp_0 : THROW_CCE()).e1());
              this.a2g_1.q2f_1 = add(this.a2g_1.q2f_1, this.a2g_1.n2f_1.j1p(this.a2g_1.l2f_1.z2e()));
              this.m8_1 = 5;
              suspendResult = flushIfNeeded(this.a2g_1.l2f_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              ByteChannelScanner$checkBounds(this.a2g_1, nextMatch);
              var tmp_1 = this.a2g_1;
              var tmp_2 = this.a2g_1.q2f_1;
              var tmp_3 = this.a2g_1.l2f_1.z2e();
              tmp_1.q2f_1 = add(tmp_2, this.a2g_1.n2f_1.g1p(tmp_3 instanceof Buffer ? tmp_3 : THROW_CCE(), nextMatch));
              this.m8_1 = 4;
              suspendResult = flushIfNeeded(this.a2g_1.l2f_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 4:
            return Unit$instance;
          case 5:
            this.m8_1 = 6;
            continue $sm;
          case 6:
            this.m8_1 = 1;
            continue $sm;
          case 7:
            return Unit$instance;
          case 8:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 8) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  function ByteChannelScanner$$checkFullMatchCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.k2g_1 = _this__u8e3s4;
  }
  protoOf(ByteChannelScanner$$checkFullMatchCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 8;
            this.m8_1 = 1;
            continue $sm;
          case 1:
            if (!this.k2g_1.n2f_1.g1o()) {
              this.m2g_1 = true;
              this.m8_1 = 3;
              continue $sm;
            } else {
              this.m8_1 = 2;
              suspendResult = this.k2g_1.j2f_1.f2f(VOID, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 2:
            this.m2g_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 3:
            if (!this.m2g_1) {
              this.m8_1 = 7;
              continue $sm;
            }

            this.l2g_1 = this.k2g_1.n2f_1.j1o();
            if (this.k2g_1.r2f_1 > 0 && !(this.l2g_1 === this.k2g_1.k2f_1.d1(this.k2g_1.r2f_1))) {
              var oldMatchIndex = this.k2g_1.r2f_1;
              while (this.k2g_1.r2f_1 > 0 && !(this.l2g_1 === this.k2g_1.k2f_1.d1(this.k2g_1.r2f_1))) {
                this.k2g_1.r2f_1 = this.k2g_1.o2f_1[this.k2g_1.r2f_1 - 1 | 0];
              }
              var retained = fromInt(oldMatchIndex - this.k2g_1.r2f_1 | 0);
              ByteChannelScanner$checkBounds(this.k2g_1, retained);
              var tmp_0 = this.k2g_1;
              var tmp_1 = this.k2g_1.q2f_1;
              var tmp_2 = this.k2g_1.l2f_1.z2e();
              tmp_0.q2f_1 = add(tmp_1, this.k2g_1.p2f_1.g1p(tmp_2 instanceof Buffer ? tmp_2 : THROW_CCE(), retained));
              if (this.k2g_1.r2f_1 === 0 && !(this.l2g_1 === this.k2g_1.k2f_1.d1(this.k2g_1.r2f_1))) {
                this.m8_1 = 6;
                suspendResult = writeByte(this.k2g_1.l2f_1, this.l2g_1, this);
                if (suspendResult === get_COROUTINE_SUSPENDED()) {
                  return suspendResult;
                }
                continue $sm;
              } else {
                this.m8_1 = 4;
                continue $sm;
              }
            } else {
              this.m8_1 = 5;
              continue $sm;
            }

          case 4:
            this.m8_1 = 5;
            continue $sm;
          case 5:
            this.k2g_1.r2f_1 = this.k2g_1.r2f_1 + 1 | 0;
            if (this.k2g_1.r2f_1 === this.k2g_1.k2f_1.e1()) {
              return true;
            }

            this.k2g_1.p2f_1.z1p(this.l2g_1);
            this.m8_1 = 1;
            continue $sm;
          case 6:
            var _unary__edvuaz = this.k2g_1.q2f_1;
            this.k2g_1.q2f_1 = add(_unary__edvuaz, get_ONE());
            return false;
          case 7:
            return false;
          case 8:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 8) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  function ByteChannelScanner(channel, matchString, writeChannel, limit) {
    limit = limit === VOID ? 9223372036854775807n : limit;
    this.j2f_1 = channel;
    this.k2f_1 = matchString;
    this.l2f_1 = writeChannel;
    this.m2f_1 = limit;
    // Inline function 'kotlin.require' call
    if (!(this.k2f_1.e1() > 0)) {
      var message = 'Empty match string not permitted for scanning';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString_1(message));
    }
    this.n2f_1 = this.j2f_1.y2e();
    this.o2f_1 = ByteChannelScanner$buildPartialMatchTable(this);
    this.p2f_1 = new Buffer();
    this.q2f_1 = 0n;
    this.r2f_1 = 0;
  }
  protoOf(ByteChannelScanner).y2g = function (ignoreMissing, $completion) {
    return (new ByteChannelScanner$$findNextCOROUTINE$(this, ignoreMissing, $completion)).u8();
  };
  function attachJob(_this__u8e3s4, job) {
    job.v1s(true, VOID, attachJob$lambda(_this__u8e3s4));
  }
  function attachWriterJob(_this__u8e3s4, writerJob) {
    var tmp = writerJob.z2g_1;
    var tmp0_safe_receiver = tmp instanceof ByteChannel ? tmp : null;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.i2f(attachWriterJob$lambda(_this__u8e3s4));
    }
  }
  function attachJob$lambda($this_attachJob) {
    return function (it) {
      if (!(it == null)) {
        $this_attachJob.h2f(it);
      }
      return Unit$instance;
    };
  }
  function attachWriterJob$lambda($this_attachWriterJob) {
    return function (cause) {
      if (!(cause == null)) {
        $this_attachWriterJob.h2f(cause);
      }
      return Unit$instance;
    };
  }
  var ByteReadChannel$Companion$instance;
  function ByteReadChannel$Companion$getInstance() {
    ByteReadChannel$static_init();
    return ByteReadChannel$Companion$instance;
  }
  function ByteReadChannel$Companion$Empty$1() {
    this.b2h_1 = null;
    this.c2h_1 = new Buffer();
  }
  protoOf(ByteReadChannel$Companion$Empty$1).m2d = function () {
    return this.b2h_1;
  };
  protoOf(ByteReadChannel$Companion$Empty$1).b2f = function () {
    return true;
  };
  protoOf(ByteReadChannel$Companion$Empty$1).y2e = function () {
    return this.c2h_1;
  };
  protoOf(ByteReadChannel$Companion$Empty$1).e2f = function (min, $completion) {
    return false;
  };
  protoOf(ByteReadChannel$Companion$Empty$1).h2f = function (cause) {
  };
  var ByteReadChannel$static_init_state;
  function ByteReadChannel$static_init() {
    var state = ByteReadChannel$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ByteReadChannel_1);
    }
    ByteReadChannel$static_init_state = 0;
    try {
      if (ByteReadChannel$Companion$instance == null)
        new ByteReadChannel$Companion();
    } catch ($p) {
      var reason = $p;
      ByteReadChannel$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function ByteReadChannel$Companion() {
    ByteReadChannel$Companion$instance = this;
    this.d2h_1 = new ByteReadChannel$Companion$Empty$1();
  }
  function ByteReadChannel_1() {
  }
  function cancel_0(_this__u8e3s4) {
    _this__u8e3s4.h2f(IOException$IOException_init_$Create$('Channel was cancelled'));
  }
  function readBuffer(_this__u8e3s4, $completion) {
    return (new $readBufferCOROUTINE$(_this__u8e3s4, $completion)).u8();
  }
  function toByteArray(_this__u8e3s4, $completion) {
    return (new $toByteArrayCOROUTINE$(_this__u8e3s4, $completion)).u8();
  }
  function copyTo(_this__u8e3s4, channel, limit, $completion) {
    return (new $copyToCOROUTINE$(_this__u8e3s4, channel, limit, $completion)).u8();
  }
  function rethrowCloseCauseIfNeeded(_this__u8e3s4) {
    var tmp0_safe_receiver = _this__u8e3s4.m2d();
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      throw tmp0_safe_receiver;
    }
  }
  function discard(_this__u8e3s4, max, $completion) {
    max = max === VOID ? 9223372036854775807n : max;
    return (new $discardCOROUTINE$(_this__u8e3s4, max, $completion)).u8();
  }
  function copyTo_0(_this__u8e3s4, channel, $completion) {
    return (new $copyToCOROUTINE$_0(_this__u8e3s4, channel, $completion)).u8();
  }
  function readAvailable(_this__u8e3s4, buffer, offset, length, $completion) {
    offset = offset === VOID ? 0 : offset;
    length = length === VOID ? buffer.length - offset | 0 : length;
    return (new $readAvailableCOROUTINE$(_this__u8e3s4, buffer, offset, length, $completion)).u8();
  }
  function skipIfFound(_this__u8e3s4, byteString, $completion) {
    return (new $skipIfFoundCOROUTINE$(_this__u8e3s4, byteString, $completion)).u8();
  }
  function readPacket(_this__u8e3s4, packet, $completion) {
    return (new $readPacketCOROUTINE$(_this__u8e3s4, packet, $completion)).u8();
  }
  function readUntil(_this__u8e3s4, matchString, writeChannel, limit, ignoreMissing, $completion) {
    limit = limit === VOID ? 9223372036854775807n : limit;
    ignoreMissing = ignoreMissing === VOID ? false : ignoreMissing;
    return (new ByteChannelScanner(_this__u8e3s4, matchString, writeChannel, limit)).y2g(ignoreMissing, $completion);
  }
  function readLineStrictTo(_this__u8e3s4, out, limit, lineEnding, $completion) {
    limit = limit === VOID ? 9223372036854775807n : limit;
    lineEnding = lineEnding === VOID ? LineEnding$Default$getInstance() : lineEnding;
    // Inline function 'kotlin.require' call
    if (!(limit >= 0n)) {
      var message = 'Limit (' + limit.toString() + ') should be non-negative';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString_1(message));
    }
    return internalReadLineTo(_this__u8e3s4, out, limit, lineEnding.equals(LineEnding$Lenient$getInstance()), true, $completion);
  }
  function get_availableForRead(_this__u8e3s4) {
    return convertToInt(_this__u8e3s4.y2e().f1o().e1());
  }
  function peek(_this__u8e3s4, count, $completion) {
    return (new $peekCOROUTINE$(_this__u8e3s4, count, $completion)).u8();
  }
  function internalReadLineTo(_this__u8e3s4, out, limit, lenientLineEnding, throwOnIncompleteLine, $completion) {
    return (new $internalReadLineToCOROUTINE$(_this__u8e3s4, out, limit, lenientLineEnding, throwOnIncompleteLine, $completion)).u8();
  }
  function throwEndOfStreamException(consumed) {
    throw EOFException$EOFException_init_$Create$('Unexpected end of stream after reading ' + consumed.toString() + ' bytes');
  }
  function throwTooLongLineException(limit) {
    throw new TooLongLineException('Line exceeds limit of ' + limit.toString() + ' bytes');
  }
  function rethrowCloseCauseIfNeeded_0(_this__u8e3s4) {
    var tmp0_safe_receiver = _this__u8e3s4.m2d();
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      throw tmp0_safe_receiver;
    }
  }
  function internalReadLineTo$bufferBytes(outBuffer, readBuffer, consumed, count) {
    if (count > 0n) {
      if (outBuffer._v == null) {
        outBuffer._v = new Buffer();
      }
      outBuffer._v.t1p(readBuffer, count);
      consumed._v = add(consumed._v, count);
    }
  }
  function internalReadLineTo$appendOrBuffer(outBuffer, $out, readBuffer, consumed, count) {
    if (outBuffer._v == null) {
      if (count > 0n) {
        $out.b1(readString(readBuffer, count));
        consumed._v = add(consumed._v, count);
      }
    } else {
      internalReadLineTo$bufferBytes(outBuffer, readBuffer, consumed, count);
    }
  }
  function internalReadLineTo$scanForSoleCr(_this__u8e3s4, $lenientLineEnding, lfIndex, limitLeft) {
    if (!$lenientLineEnding)
      return -1n;
    var tmp;
    if (lfIndex === -1n) {
      // Inline function 'kotlin.Long.minus' call
      var this_0 = get_remaining(_this__u8e3s4);
      // Inline function 'kotlin.comparisons.minOf' call
      var b = subtract(this_0, fromInt(1));
      tmp = limitLeft <= b ? limitLeft : b;
    } else if (lfIndex === 0n) {
      tmp = 0n;
    } else {
      // Inline function 'kotlin.Long.minus' call
      tmp = subtract(lfIndex, fromInt(1));
    }
    var endIndex = tmp;
    return indexOf(_this__u8e3s4, 13, VOID, endIndex);
  }
  function internalReadLineTo$discardCrlfOrCr(_this__u8e3s4, $this_internalReadLineTo, $lenientLineEnding, $completion) {
    return (new $internalReadLineTo$discardCrlfOrCrCOROUTINE$(_this__u8e3s4, $this_internalReadLineTo, $lenientLineEnding, $completion)).u8();
  }
  function $readBufferCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.m2h_1 = _this__u8e3s4;
  }
  protoOf($readBufferCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 5;
            this.n2h_1 = new Buffer();
            this.m8_1 = 1;
            continue $sm;
          case 1:
            if (!!this.m2h_1.b2f()) {
              this.m8_1 = 4;
              continue $sm;
            }

            if (this.m2h_1.y2e().g1o()) {
              this.m8_1 = 2;
              suspendResult = this.m2h_1.f2f(VOID, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.m8_1 = 3;
              continue $sm;
            }

          case 2:
            this.m8_1 = 3;
            continue $sm;
          case 3:
            this.n2h_1.y1p(this.m2h_1.y2e());
            this.m8_1 = 1;
            continue $sm;
          case 4:
            rethrowCloseCauseIfNeeded(this.m2h_1);
            return this.n2h_1;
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
  function $toByteArrayCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.w2h_1 = _this__u8e3s4;
  }
  protoOf($toByteArrayCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 2;
            this.m8_1 = 1;
            suspendResult = readBuffer(this.w2h_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var ARGUMENT = suspendResult;
            return readBytes(ARGUMENT);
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
  function $copyToCOROUTINE$(_this__u8e3s4, channel, limit, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.f2i_1 = _this__u8e3s4;
    this.g2i_1 = channel;
    this.h2i_1 = limit;
  }
  protoOf($copyToCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 12;
            this.i2i_1 = this.h2i_1;
            this.m8_1 = 1;
            continue $sm;
          case 1:
            this.n8_1 = 8;
            this.n8_1 = 7;
            this.m8_1 = 2;
            continue $sm;
          case 2:
            if (!(!this.f2i_1.b2f() && this.i2i_1 > 0n)) {
              this.m8_1 = 6;
              continue $sm;
            }

            if (this.f2i_1.y2e().g1o()) {
              this.m8_1 = 3;
              suspendResult = this.f2i_1.f2f(VOID, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.m8_1 = 4;
              continue $sm;
            }

          case 3:
            this.m8_1 = 4;
            continue $sm;
          case 4:
            var tmp0 = this.i2i_1;
            var b = get_remaining(this.f2i_1.y2e());
            var count = tmp0 <= b ? tmp0 : b;
            this.f2i_1.y2e().i1p(this.g2i_1.z2e(), count);
            this.i2i_1 = subtract(this.i2i_1, count);
            this.m8_1 = 5;
            suspendResult = this.g2i_1.w2e(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 5:
            this.m8_1 = 2;
            continue $sm;
          case 6:
            this.n8_1 = 12;
            this.m8_1 = 10;
            continue $sm;
          case 7:
            this.n8_1 = 8;
            if (this.p8_1 instanceof Error) {
              var cause = this.p8_1;
              this.f2i_1.h2f(cause);
              close_0(this.g2i_1, cause);
              throw cause;
            } else {
              throw this.p8_1;
            }

          case 8:
            this.n8_1 = 12;
            this.j2i_1 = this.p8_1;
            this.m8_1 = 9;
            suspendResult = this.g2i_1.w2e(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 9:
            throw this.j2i_1;
          case 10:
            this.n8_1 = 12;
            this.m8_1 = 11;
            suspendResult = this.g2i_1.w2e(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 11:
            return subtract(this.h2i_1, this.i2i_1);
          case 12:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 12) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  function $discardCOROUTINE$(_this__u8e3s4, max, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.s2i_1 = _this__u8e3s4;
    this.t2i_1 = max;
  }
  protoOf($discardCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 5;
            this.u2i_1 = this.t2i_1;
            this.m8_1 = 1;
            continue $sm;
          case 1:
            if (!(this.u2i_1 > 0n && !this.s2i_1.b2f())) {
              this.m8_1 = 4;
              continue $sm;
            }

            if (get_availableForRead(this.s2i_1) === 0) {
              this.m8_1 = 2;
              suspendResult = this.s2i_1.f2f(VOID, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.m8_1 = 3;
              continue $sm;
            }

          case 2:
            this.m8_1 = 3;
            continue $sm;
          case 3:
            var tmp0 = this.u2i_1;
            var b = get_remaining(this.s2i_1.y2e());
            var count = tmp0 <= b ? tmp0 : b;
            discard_0(this.s2i_1.y2e(), count);
            this.u2i_1 = subtract(this.u2i_1, count);
            this.m8_1 = 1;
            continue $sm;
          case 4:
            return subtract(this.t2i_1, this.u2i_1);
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
  function $copyToCOROUTINE$_0(_this__u8e3s4, channel, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.d2j_1 = _this__u8e3s4;
    this.e2j_1 = channel;
  }
  protoOf($copyToCOROUTINE$_0).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 11;
            this.f2j_1 = 0n;
            this.m8_1 = 1;
            continue $sm;
          case 1:
            this.n8_1 = 7;
            this.n8_1 = 6;
            this.m8_1 = 2;
            continue $sm;
          case 2:
            if (!!this.d2j_1.b2f()) {
              this.m8_1 = 5;
              continue $sm;
            }

            this.f2j_1 = add(this.f2j_1, this.d2j_1.y2e().j1p(this.e2j_1.z2e()));
            this.m8_1 = 3;
            suspendResult = this.e2j_1.w2e(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 3:
            this.m8_1 = 4;
            suspendResult = this.d2j_1.f2f(VOID, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 4:
            this.m8_1 = 2;
            continue $sm;
          case 5:
            this.n8_1 = 11;
            this.m8_1 = 9;
            continue $sm;
          case 6:
            this.n8_1 = 7;
            if (this.p8_1 instanceof Error) {
              var cause = this.p8_1;
              this.d2j_1.h2f(cause);
              close_0(this.e2j_1, cause);
              throw cause;
            } else {
              throw this.p8_1;
            }

          case 7:
            this.n8_1 = 11;
            this.g2j_1 = this.p8_1;
            this.m8_1 = 8;
            suspendResult = this.e2j_1.w2e(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 8:
            throw this.g2j_1;
          case 9:
            this.n8_1 = 11;
            this.m8_1 = 10;
            suspendResult = this.e2j_1.w2e(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 10:
            return this.f2j_1;
          case 11:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 11) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  function $readAvailableCOROUTINE$(_this__u8e3s4, buffer, offset, length, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.p2j_1 = _this__u8e3s4;
    this.q2j_1 = buffer;
    this.r2j_1 = offset;
    this.s2j_1 = length;
  }
  protoOf($readAvailableCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 3;
            if (this.p2j_1.b2f())
              return -1;
            if (this.p2j_1.y2e().g1o()) {
              this.m8_1 = 1;
              suspendResult = this.p2j_1.f2f(VOID, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.m8_1 = 2;
              continue $sm;
            }

          case 1:
            this.m8_1 = 2;
            continue $sm;
          case 2:
            if (this.p2j_1.b2f())
              return -1;
            return readAvailable_0(this.p2j_1.y2e(), this.q2j_1, this.r2j_1, this.s2j_1);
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
  function $skipIfFoundCOROUTINE$(_this__u8e3s4, byteString, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.b2k_1 = _this__u8e3s4;
    this.c2k_1 = byteString;
  }
  protoOf($skipIfFoundCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 4;
            this.m8_1 = 1;
            suspendResult = peek(this.b2k_1, this.c2k_1.e1(), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var ARGUMENT = suspendResult;
            if (equals(ARGUMENT, this.c2k_1)) {
              this.m8_1 = 3;
              suspendResult = discard(this.b2k_1, fromInt(this.c2k_1.e1()), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.m8_1 = 2;
              continue $sm;
            }

          case 2:
            return false;
          case 3:
            return true;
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
  function $readPacketCOROUTINE$(_this__u8e3s4, packet, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.l2k_1 = _this__u8e3s4;
    this.m2k_1 = packet;
  }
  protoOf($readPacketCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 6;
            this.n2k_1 = new Buffer();
            this.m8_1 = 1;
            continue $sm;
          case 1:
            if (!(this.n2k_1.e1() < fromInt(this.m2k_1))) {
              this.m8_1 = 5;
              continue $sm;
            }

            if (this.l2k_1.y2e().g1o()) {
              this.m8_1 = 2;
              suspendResult = this.l2k_1.f2f(VOID, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.m8_1 = 3;
              continue $sm;
            }

          case 2:
            this.m8_1 = 3;
            continue $sm;
          case 3:
            if (this.l2k_1.b2f()) {
              this.m8_1 = 5;
              continue $sm;
            } else {
              this.m8_1 = 4;
              continue $sm;
            }

          case 4:
            if (get_remaining(this.l2k_1.y2e()) > subtract(numberToLong(this.m2k_1), this.n2k_1.e1())) {
              this.l2k_1.y2e().i1p(this.n2k_1, subtract(numberToLong(this.m2k_1), this.n2k_1.e1()));
            } else {
              this.l2k_1.y2e().j1p(this.n2k_1);
            }

            this.m8_1 = 1;
            continue $sm;
          case 5:
            if (this.n2k_1.e1() < fromInt(this.m2k_1)) {
              throw EOFException$EOFException_init_$Create$('Not enough data available, required ' + this.m2k_1 + ' bytes but only ' + this.n2k_1.e1().toString() + ' available');
            }

            return this.n2k_1;
          case 6:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 6) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  function $peekCOROUTINE$(_this__u8e3s4, count, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.w2k_1 = _this__u8e3s4;
    this.x2k_1 = count;
  }
  protoOf($peekCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 3;
            if (this.w2k_1.b2f())
              return null;
            this.m8_1 = 1;
            suspendResult = this.w2k_1.e2f(this.x2k_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            if (!suspendResult) {
              return null;
            } else {
              this.m8_1 = 2;
              continue $sm;
            }

          case 2:
            return readByteString(this.w2k_1.y2e().k1p(), this.x2k_1);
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
  function $internalReadLineToCOROUTINE$(_this__u8e3s4, out, limit, lenientLineEnding, throwOnIncompleteLine, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.g2l_1 = _this__u8e3s4;
    this.h2l_1 = out;
    this.i2l_1 = limit;
    this.j2l_1 = lenientLineEnding;
    this.k2l_1 = throwOnIncompleteLine;
  }
  protoOf($internalReadLineToCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 27;
            this.o2l_1 = this.g2l_1.y2e();
            if (this.o2l_1.g1o()) {
              this.m8_1 = 1;
              suspendResult = this.g2l_1.f2f(VOID, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.m8_1 = 2;
              continue $sm;
            }

          case 1:
            this.m8_1 = 2;
            continue $sm;
          case 2:
            if (this.g2l_1.b2f())
              return -1n;
            this.n2l_1 = {_v: 0n};
            this.l2l_1 = {_v: null};
            this.m8_1 = 3;
            continue $sm;
          case 3:
            this.m8_1 = 4;
            continue $sm;
          case 4:
            this.n8_1 = 24;
            this.m8_1 = 5;
            continue $sm;
          case 5:
            if (!(this.n2l_1._v < this.i2l_1 && !this.g2l_1.b2f())) {
              this.m8_1 = 15;
              continue $sm;
            }

            this.r2l_1 = subtract(this.i2l_1, this.n2l_1._v);
            this.s2l_1 = indexOf(this.o2l_1, 10, VOID, this.r2l_1);
            var crIndex = internalReadLineTo$scanForSoleCr(this.o2l_1, this.j2l_1, this.s2l_1, this.r2l_1);
            if (crIndex >= 0n) {
              internalReadLineTo$appendOrBuffer(this.l2l_1, this.h2l_1, this.o2l_1, this.n2l_1, crIndex);
              discard_0(this.o2l_1, 1n);
              this.m2l_1 = this.n2l_1._v;
              this.n8_1 = 27;
              this.m8_1 = 25;
              continue $sm;
            } else {
              this.m8_1 = 6;
              continue $sm;
            }

          case 6:
            if (this.s2l_1 === 0n) {
              discard_0(this.o2l_1, 1n);
              this.m2l_1 = this.n2l_1._v;
              this.n8_1 = 27;
              this.m8_1 = 25;
              continue $sm;
            } else {
              this.m8_1 = 7;
              continue $sm;
            }

          case 7:
            if (this.s2l_1 > 0n) {
              var tmp_0;
              var tmp_1 = this.o2l_1.f1o();
              var this_0 = this.s2l_1;
              if (tmp_1.b1p(subtract(this_0, fromInt(1))) === 13) {
                tmp_0 = 1n;
              } else {
                tmp_0 = 0n;
              }
              var isCrlf = tmp_0;
              internalReadLineTo$appendOrBuffer(this.l2l_1, this.h2l_1, this.o2l_1, this.n2l_1, subtract(this.s2l_1, isCrlf));
              discard_0(this.o2l_1, add(numberToLong(1), isCrlf));
              this.m2l_1 = this.n2l_1._v;
              this.n8_1 = 27;
              this.m8_1 = 25;
              continue $sm;
            } else {
              this.m8_1 = 8;
              continue $sm;
            }

          case 8:
            var tmp0 = this.r2l_1;
            var b = get_remaining(this.o2l_1);
            var count = tmp0 <= b ? tmp0 : b;
            if (this.o2l_1.f1o().b1p(subtract(count, fromInt(1))) === 13) {
              internalReadLineTo$appendOrBuffer(this.l2l_1, this.h2l_1, this.o2l_1, this.n2l_1, subtract(count, fromInt(1)));
              this.m8_1 = 9;
              suspendResult = internalReadLineTo$discardCrlfOrCr(this.o2l_1, this.g2l_1, this.j2l_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              internalReadLineTo$bufferBytes(this.l2l_1, this.o2l_1, this.n2l_1, count);
              this.m8_1 = 11;
              continue $sm;
            }

          case 9:
            if (suspendResult) {
              this.m2l_1 = this.n2l_1._v;
              this.n8_1 = 27;
              this.m8_1 = 25;
              continue $sm;
            } else {
              internalReadLineTo$bufferBytes(this.l2l_1, this.o2l_1, this.n2l_1, 1n);
              this.m8_1 = 10;
              continue $sm;
            }

          case 10:
            this.m8_1 = 11;
            continue $sm;
          case 11:
            if (this.n2l_1._v < this.i2l_1 && get_remaining(this.o2l_1) === 0n) {
              this.m8_1 = 12;
              suspendResult = this.g2l_1.f2f(VOID, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.q2l_1 = false;
              this.m8_1 = 13;
              continue $sm;
            }

          case 12:
            this.q2l_1 = !suspendResult;
            this.m8_1 = 13;
            continue $sm;
          case 13:
            if (this.q2l_1) {
              this.m8_1 = 15;
              continue $sm;
            } else {
              this.m8_1 = 14;
              continue $sm;
            }

          case 14:
            this.m8_1 = 5;
            continue $sm;
          case 15:
            if (this.n2l_1._v === 0n && this.g2l_1.b2f()) {
              this.m2l_1 = -1n;
              this.n8_1 = 27;
              this.m8_1 = 25;
              continue $sm;
            } else {
              this.m8_1 = 16;
              continue $sm;
            }

          case 16:
            if (!(this.n2l_1._v <= this.i2l_1)) {
              var message = 'Consumed bytes exceed the limit: ' + this.n2l_1._v.toString() + ' > ' + this.i2l_1.toString() + ". It's an implementation bug, please report it.";
              throw IllegalStateException$IllegalStateException_init_$Create$(toString_1(message));
            }

            if (this.n2l_1._v === this.i2l_1) {
              if (this.i2l_1 === 9223372036854775807n)
                throw new TooLongLineException('Max line length exceeded');
              if (get_remaining(this.o2l_1) === 0n) {
                this.m8_1 = 18;
                suspendResult = this.g2l_1.f2f(VOID, this);
                if (suspendResult === get_COROUTINE_SUSPENDED()) {
                  return suspendResult;
                }
                continue $sm;
              } else {
                this.p2l_1 = false;
                this.m8_1 = 19;
                continue $sm;
              }
            } else {
              this.m8_1 = 17;
              continue $sm;
            }

          case 17:
            if (this.k2l_1) {
              throwEndOfStreamException(this.n2l_1._v);
            }

            this.m2l_1 = this.n2l_1._v;
            this.n8_1 = 27;
            this.m8_1 = 25;
            continue $sm;
          case 18:
            this.p2l_1 = !suspendResult;
            this.m8_1 = 19;
            continue $sm;
          case 19:
            if (this.p2l_1) {
              throwEndOfStreamException(this.n2l_1._v);
            } else {
              this.m8_1 = 20;
              continue $sm;
            }

            break;
          case 20:
            var tmp0_subject = this.o2l_1.f1o().b1p(0n);
            if (tmp0_subject === 10) {
              discard_0(this.o2l_1, 1n);
              this.m2l_1 = this.n2l_1._v;
              this.n8_1 = 27;
              this.m8_1 = 25;
              continue $sm;
            } else {
              if (tmp0_subject === 13) {
                this.m8_1 = 21;
                suspendResult = internalReadLineTo$discardCrlfOrCr(this.o2l_1, this.g2l_1, this.j2l_1, this);
                if (suspendResult === get_COROUTINE_SUSPENDED()) {
                  return suspendResult;
                }
                continue $sm;
              } else {
                this.m8_1 = 23;
                continue $sm;
              }
            }

          case 21:
            if (suspendResult) {
              this.m2l_1 = this.n2l_1._v;
              this.n8_1 = 27;
              this.m8_1 = 25;
              continue $sm;
            } else {
              this.m8_1 = 22;
              continue $sm;
            }

          case 22:
            this.m8_1 = 23;
            continue $sm;
          case 23:
            throwTooLongLineException(this.i2l_1);
            break;
          case 24:
            this.n8_1 = 27;
            var t = this.p8_1;
            if (!(this.l2l_1._v == null)) {
              this.h2l_1.b1(readString_0(this.l2l_1._v));
            }

            throw t;
          case 25:
            var tmp_2 = this.m2l_1;
            this.n8_1 = 27;
            if (!(this.l2l_1._v == null)) {
              this.h2l_1.b1(readString_0(this.l2l_1._v));
            }

            return tmp_2;
          case 26:
            this.n8_1 = 27;
            if (!(this.l2l_1._v == null)) {
              this.h2l_1.b1(readString_0(this.l2l_1._v));
            }

            return Unit$instance;
          case 27:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 27) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  function $internalReadLineTo$discardCrlfOrCrCOROUTINE$(_this__u8e3s4, $this_internalReadLineTo, $lenientLineEnding, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.b2m_1 = _this__u8e3s4;
    this.c2m_1 = $this_internalReadLineTo;
    this.d2m_1 = $lenientLineEnding;
  }
  protoOf($internalReadLineTo$discardCrlfOrCrCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 5;
            if (get_remaining(this.b2m_1) >= 2n) {
              this.f2m_1 = true;
              this.m8_1 = 2;
              continue $sm;
            } else {
              this.m8_1 = 1;
              suspendResult = this.c2m_1.e2f(2, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 1:
            this.f2m_1 = suspendResult;
            this.m8_1 = 2;
            continue $sm;
          case 2:
            if (this.f2m_1) {
              this.e2m_1 = this.b2m_1.f1o().b1p(1n) === 10;
              this.m8_1 = 3;
              continue $sm;
            } else {
              this.e2m_1 = false;
              this.m8_1 = 3;
              continue $sm;
            }

          case 3:
            if (this.e2m_1) {
              discard_0(this.b2m_1, 2n);
              return true;
            } else {
              this.m8_1 = 4;
              continue $sm;
            }

          case 4:
            if (this.d2m_1) {
              discard_0(this.b2m_1, 1n);
              return true;
            }

            return false;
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
  function ByteWriteChannel() {
  }
  function flushIfNeeded(_this__u8e3s4, $completion) {
    return (new $flushIfNeededCOROUTINE$(_this__u8e3s4, $completion)).u8();
  }
  function $flushIfNeededCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.o2m_1 = _this__u8e3s4;
  }
  protoOf($flushIfNeededCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 3;
            rethrowCloseCauseIfNeeded_0(this.o2m_1);
            if (this.o2m_1.x2e() || get_size(this.o2m_1.z2e()) >= 1048576) {
              this.m8_1 = 1;
              suspendResult = this.o2m_1.w2e(this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.m8_1 = 2;
              continue $sm;
            }

          case 1:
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
  function ByteWriteChannel$flushAndClose$ref(p0) {
    var i = new ByteWriteChannel$flushAndClose$ref_0(p0);
    return constructCallableReference(function ($completion) {
      return i.t2m($completion);
    }, 0, 1, 15, 'flushAndClose', [p0]);
  }
  function get_NO_CALLBACK() {
    _init_properties_ByteWriteChannelOperations_kt__i7slrs();
    return NO_CALLBACK;
  }
  var NO_CALLBACK;
  function WriterJob(channel, job) {
    this.z2g_1 = channel;
    this.a2h_1 = job;
  }
  protoOf(WriterJob).y1x = function () {
    return this.a2h_1;
  };
  function writer(_this__u8e3s4, coroutineContext, channel, block) {
    coroutineContext = coroutineContext === VOID ? EmptyCoroutineContext$instance : coroutineContext;
    _init_properties_ByteWriteChannelOperations_kt__i7slrs();
    // Inline function 'kotlin.apply' call
    var this_0 = launch(_this__u8e3s4, coroutineContext, VOID, writer$slambda_0(block, channel, null));
    this_0.t1s(writer$lambda(channel));
    var job = this_0;
    return new WriterJob(channel, job);
  }
  function WriterScope(channel, coroutineContext) {
    this.u2m_1 = channel;
    this.v2m_1 = coroutineContext;
  }
  protoOf(WriterScope).r1r = function () {
    return this.v2m_1;
  };
  function invokeOnCompletion(_this__u8e3s4, block) {
    _init_properties_ByteWriteChannelOperations_kt__i7slrs();
    return _this__u8e3s4.y1x().t1s(block);
  }
  function writeFully(_this__u8e3s4, value, startIndex, endIndex, $completion) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    endIndex = endIndex === VOID ? value.length : endIndex;
    _this__u8e3s4.z2e().p1p(value, startIndex, endIndex);
    return flushIfNeeded(_this__u8e3s4, $completion);
  }
  function close_0(_this__u8e3s4, cause) {
    _init_properties_ByteWriteChannelOperations_kt__i7slrs();
    if (cause == null) {
      fireAndForget(ByteWriteChannel$flushAndClose$ref(_this__u8e3s4));
    } else {
      _this__u8e3s4.h2f(cause);
    }
  }
  function writePacket(_this__u8e3s4, source, $completion) {
    return (new $writePacketCOROUTINE$(_this__u8e3s4, source, $completion)).u8();
  }
  function writer_0(_this__u8e3s4, coroutineContext, autoFlush, block) {
    coroutineContext = coroutineContext === VOID ? EmptyCoroutineContext$instance : coroutineContext;
    autoFlush = autoFlush === VOID ? false : autoFlush;
    _init_properties_ByteWriteChannelOperations_kt__i7slrs();
    return writer(_this__u8e3s4, coroutineContext, new ByteChannel(autoFlush), block);
  }
  function fireAndForget(_this__u8e3s4) {
    _init_properties_ByteWriteChannelOperations_kt__i7slrs();
    startCoroutineCancellable(_this__u8e3s4, get_NO_CALLBACK());
  }
  function writeByte(_this__u8e3s4, value, $completion) {
    _this__u8e3s4.z2e().z1p(value);
    return flushIfNeeded(_this__u8e3s4, $completion);
  }
  function NO_CALLBACK$1() {
    this.g2n_1 = EmptyCoroutineContext$instance;
  }
  protoOf(NO_CALLBACK$1).s8 = function () {
    return this.g2n_1;
  };
  protoOf(NO_CALLBACK$1).t8 = function (result) {
    return Unit$instance;
  };
  protoOf(NO_CALLBACK$1).x8 = function (result) {
    return this.t8(result);
  };
  function writer$slambda($block, $channel, resultContinuation) {
    this.p2n_1 = $block;
    this.q2n_1 = $channel;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(writer$slambda).y2n = function ($this$launch, $completion) {
    return this.z2n($this$launch, $completion).u8();
  };
  protoOf(writer$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.y2n(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(writer$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 14;
            this.u2n_1 = Job(get_job(this.r2n_1.r1r()));
            this.m8_1 = 1;
            continue $sm;
          case 1:
            this.n8_1 = 4;
            this.n8_1 = 3;
            this.m8_1 = 2;
            suspendResult = this.p2n_1(new WriterScope(this.q2n_1, this.r2n_1.r1r().yf(this.u2n_1)), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.u2n_1.t1y();
            if (get_job(this.r2n_1.r1r()).n1s()) {
              this.q2n_1.h2f(get_job(this.r2n_1.r1r()).q1s());
            }

            this.n8_1 = 14;
            this.m8_1 = 9;
            continue $sm;
          case 3:
            this.n8_1 = 4;
            if (this.p8_1 instanceof Error) {
              var cause = this.p8_1;
              cancel(this.u2n_1, 'Exception thrown while writing to channel', cause);
              this.q2n_1.h2f(cause);
              this.n8_1 = 14;
              this.m8_1 = 9;
              continue $sm;
            } else {
              throw this.p8_1;
            }

          case 4:
            this.n8_1 = 14;
            this.v2n_1 = this.p8_1;
            this.m8_1 = 5;
            suspendResult = this.u2n_1.x1s(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 5:
            this.r2n_1;
            this.n8_1 = 7;
            this.x2n_1 = Result$Companion$instance;
            this.m8_1 = 6;
            suspendResult = this.q2n_1.g2f(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 6:
            this.x2n_1;
            this.w2n_1 = Result$__init__impl__6qmjmw(Unit$instance);
            this.n8_1 = 14;
            this.m8_1 = 8;
            continue $sm;
          case 7:
            this.n8_1 = 14;
            if (this.p8_1 instanceof Error) {
              var e = this.p8_1;
              this.w2n_1 = Result$__init__impl__6qmjmw(createFailure(e));
              this.m8_1 = 8;
              continue $sm;
            } else {
              throw this.p8_1;
            }

          case 8:
            this.n8_1 = 14;
            throw this.v2n_1;
          case 9:
            this.n8_1 = 14;
            this.m8_1 = 10;
            suspendResult = this.u2n_1.x1s(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 10:
            this.r2n_1;
            this.n8_1 = 12;
            this.t2n_1 = Result$Companion$instance;
            this.m8_1 = 11;
            suspendResult = this.q2n_1.g2f(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 11:
            this.t2n_1;
            this.s2n_1 = Result$__init__impl__6qmjmw(Unit$instance);
            this.n8_1 = 14;
            this.m8_1 = 13;
            continue $sm;
          case 12:
            this.n8_1 = 14;
            if (this.p8_1 instanceof Error) {
              var e_0 = this.p8_1;
              this.s2n_1 = Result$__init__impl__6qmjmw(createFailure(e_0));
              this.m8_1 = 13;
              continue $sm;
            } else {
              throw this.p8_1;
            }

          case 13:
            this.n8_1 = 14;
            return Unit$instance;
          case 14:
            throw this.p8_1;
        }
      } catch ($p) {
        var e_1 = $p;
        if (this.n8_1 === 14) {
          throw e_1;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e_1;
        }
      }
     while (true);
  };
  protoOf(writer$slambda).z2n = function ($this$launch, completion) {
    var i = new writer$slambda(this.p2n_1, this.q2n_1, completion);
    i.r2n_1 = $this$launch;
    return i;
  };
  function writer$slambda_0($block, $channel, resultContinuation) {
    var i = new writer$slambda($block, $channel, resultContinuation);
    return constructCallableReference(function ($this$launch, $completion) {
      return i.y2n($this$launch, $completion);
    }, 1);
  }
  function writer$lambda($channel) {
    return function (it) {
      if (!(it == null) && !$channel.a2f()) {
        $channel.h2f(it);
      }
      return Unit$instance;
    };
  }
  function ByteWriteChannel$flushAndClose$ref_0(p0) {
    KFunctionImpl.call(this, 1, 1, 15);
    this.s2m_1 = p0;
  }
  protoOf(ByteWriteChannel$flushAndClose$ref_0).t2m = function ($completion) {
    return this.s2m_1.g2f($completion);
  };
  protoOf(ByteWriteChannel$flushAndClose$ref_0).h9 = function ($completion) {
    return this.t2m($completion);
  };
  function $writePacketCOROUTINE$(_this__u8e3s4, source, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.e2n_1 = _this__u8e3s4;
    this.f2n_1 = source;
  }
  protoOf($writePacketCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 4;
            this.m8_1 = 1;
            continue $sm;
          case 1:
            if (!!this.f2n_1.g1o()) {
              this.m8_1 = 3;
              continue $sm;
            }

            this.e2n_1.z2e().t1p(this.f2n_1, get_remaining(this.f2n_1));
            this.m8_1 = 2;
            suspendResult = flushIfNeeded(this.e2n_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.m8_1 = 1;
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
  var properties_initialized_ByteWriteChannelOperations_kt_acrf6u;
  function _init_properties_ByteWriteChannelOperations_kt__i7slrs() {
    var state = properties_initialized_ByteWriteChannelOperations_kt_acrf6u;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_ByteWriteChannelOperations_kt_acrf6u = 0;
    try {
      NO_CALLBACK = new NO_CALLBACK$1();
    } catch ($p) {
      var reason = $p;
      properties_initialized_ByteWriteChannelOperations_kt_acrf6u = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_CLOSED() {
    _init_properties_CloseToken_kt__9ucr41();
    return CLOSED;
  }
  var CLOSED;
  var CloseToken$Companion$instance;
  function CloseToken$Companion() {
  }
  function CloseToken$access$_get_origin__2c8fum($this) {
    return $this.c2f_1;
  }
  function CloseToken(origin) {
    this.c2f_1 = origin;
  }
  protoOf(CloseToken).d2f = function () {
    return !(this.c2f_1 == null);
  };
  var properties_initialized_CloseToken_kt_lgg8zn;
  function _init_properties_CloseToken_kt__9ucr41() {
    var state = properties_initialized_CloseToken_kt_lgg8zn;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_CloseToken_kt_lgg8zn = 0;
    try {
      CLOSED = new CloseToken(null);
    } catch ($p) {
      var reason = $p;
      properties_initialized_CloseToken_kt_lgg8zn = 2;
      staticInitializationFailure(reason);
    }
  }
  function CountedByteReadChannel$transferFromDelegate($this) {
    CountedByteReadChannel$updateConsumed($this);
    var appended = $this.b2o_1.y1p($this.a2o_1.y2e());
    $this.c2o_1 = add($this.c2o_1, appended);
  }
  function CountedByteReadChannel$updateConsumed($this) {
    $this.d2o_1 = add($this.d2o_1, subtract($this.c2o_1, $this.b2o_1.e1()));
    $this.c2o_1 = $this.b2o_1.e1();
  }
  function CountedByteReadChannel$$awaitContentCOROUTINE$(_this__u8e3s4, min, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.m2o_1 = _this__u8e3s4;
    this.n2o_1 = min;
  }
  protoOf(CountedByteReadChannel$$awaitContentCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 3;
            if (this.m2o_1.y2e().e1() >= fromInt(this.n2o_1)) {
              return true;
            }

            this.m8_1 = 1;
            suspendResult = this.m2o_1.a2o_1.e2f(this.n2o_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            if (suspendResult) {
              CountedByteReadChannel$transferFromDelegate(this.m2o_1);
              return true;
            } else {
              this.m8_1 = 2;
              continue $sm;
            }

          case 2:
            return false;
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
  function CountedByteReadChannel(delegate) {
    this.a2o_1 = delegate;
    this.b2o_1 = new Buffer();
    this.c2o_1 = 0n;
    this.d2o_1 = 0n;
  }
  protoOf(CountedByteReadChannel).o2o = function () {
    CountedByteReadChannel$updateConsumed(this);
    return this.d2o_1;
  };
  protoOf(CountedByteReadChannel).m2d = function () {
    return this.a2o_1.m2d();
  };
  protoOf(CountedByteReadChannel).b2f = function () {
    return this.b2o_1.g1o() && this.a2o_1.b2f();
  };
  protoOf(CountedByteReadChannel).y2e = function () {
    CountedByteReadChannel$transferFromDelegate(this);
    return this.b2o_1;
  };
  protoOf(CountedByteReadChannel).e2f = function (min, $completion) {
    return (new CountedByteReadChannel$$awaitContentCOROUTINE$(this, min, $completion)).u8();
  };
  protoOf(CountedByteReadChannel).h2f = function (cause) {
    this.a2o_1.h2f(cause);
    this.b2o_1.x3();
  };
  function counted(_this__u8e3s4) {
    return new CountedByteReadChannel(_this__u8e3s4);
  }
  function readText(_this__u8e3s4) {
    return readString_1(_this__u8e3s4);
  }
  function ClosedByteChannelException(cause) {
    cause = cause === VOID ? null : cause;
    IOException$IOException_init_$Init$(cause == null ? null : cause.message, cause, this);
    captureStack(this, ClosedByteChannelException);
  }
  function ClosedReadChannelException(cause) {
    cause = cause === VOID ? null : cause;
    ClosedByteChannelException.call(this, cause);
    captureStack(this, ClosedReadChannelException);
  }
  function ClosedWriteChannelException(cause) {
    cause = cause === VOID ? null : cause;
    ClosedByteChannelException.call(this, cause);
    captureStack(this, ClosedWriteChannelException);
  }
  var LineEnding$static_init_state;
  function LineEnding$static_init() {
    var state = LineEnding$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(LineEnding);
    }
    LineEnding$static_init_state = 0;
    try {
      LineEnding$Default$instance = new LineEnding('Default', 0);
      LineEnding$Lenient$instance = new LineEnding('Lenient', 1);
    } catch ($p) {
      var reason = $p;
      LineEnding$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var LineEnding$Default$instance;
  var LineEnding$Lenient$instance;
  function LineEnding$Default$getInstance() {
    LineEnding$static_init();
    return LineEnding$Default$instance;
  }
  function LineEnding$Lenient$getInstance() {
    LineEnding$static_init();
    return LineEnding$Lenient$instance;
  }
  function LineEnding(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  var LineEndingMode$Companion$instance;
  function LineEndingMode$Companion$getInstance() {
    LineEndingMode$static_init();
    return LineEndingMode$Companion$instance;
  }
  var LineEndingMode$static_init_state;
  function LineEndingMode$static_init() {
    var state = LineEndingMode$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(LineEndingMode);
    }
    LineEndingMode$static_init_state = 0;
    try {
      if (LineEndingMode$Companion$instance == null)
        new LineEndingMode$Companion();
    } catch ($p) {
      var reason = $p;
      LineEndingMode$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function LineEndingMode$__init__impl__4ydwzr(mode) {
    LineEndingMode$static_init();
    return mode;
  }
  function LineEndingMode$_get_mode__axca1a($this) {
    return $this;
  }
  function LineEndingMode$contains_impl_krem48($this, other) {
    return (LineEndingMode$_get_mode__axca1a($this) | LineEndingMode$_get_mode__axca1a(other)) === LineEndingMode$_get_mode__axca1a($this);
  }
  function LineEndingMode$plus_impl_99mmfn($this, other) {
    return LineEndingMode$__init__impl__4ydwzr(LineEndingMode$_get_mode__axca1a($this) | LineEndingMode$_get_mode__axca1a(other));
  }
  function LineEndingMode$toString_impl_rsn63p($this) {
    var tmp;
    if ($this === LineEndingMode$Companion$getInstance().p2o_1) {
      tmp = 'CR';
    } else if ($this === LineEndingMode$Companion$getInstance().q2o_1) {
      tmp = 'LF';
    } else if ($this === LineEndingMode$Companion$getInstance().r2o_1) {
      tmp = 'CRLF';
    } else {
      // Inline function 'kotlin.collections.filter' call
      var tmp0 = LineEndingMode$Companion$getInstance().t2o_1;
      // Inline function 'kotlin.collections.filterTo' call
      var destination = ArrayList$ArrayList_init_$Create$();
      var _iterator__ex2g4s = tmp0.t();
      while (_iterator__ex2g4s.u()) {
        var element = _iterator__ex2g4s.v();
        var it = element.u2o_1;
        if (LineEndingMode$contains_impl_krem48($this, it)) {
          destination.c1(element);
        }
      }
      tmp = toString_1(destination);
    }
    return tmp;
  }
  function LineEndingMode$Companion() {
    LineEndingMode$Companion$instance = this;
    this.p2o_1 = LineEndingMode$__init__impl__4ydwzr(1);
    this.q2o_1 = LineEndingMode$__init__impl__4ydwzr(2);
    this.r2o_1 = LineEndingMode$__init__impl__4ydwzr(4);
    this.s2o_1 = LineEndingMode$__init__impl__4ydwzr(7);
    this.t2o_1 = listOf([new LineEndingMode(this.p2o_1), new LineEndingMode(this.q2o_1), new LineEndingMode(this.r2o_1)]);
  }
  function LineEndingMode$hashCode_impl_lhaz2k($this) {
    return $this;
  }
  function LineEndingMode$equals_impl_h6m2s8($this, other) {
    if (!(other instanceof LineEndingMode))
      return false;
    if (!($this === other.u2o_1))
      return false;
    return true;
  }
  function LineEndingMode(mode) {
    LineEndingMode$Companion$getInstance();
    this.u2o_1 = mode;
  }
  protoOf(LineEndingMode).toString = function () {
    return LineEndingMode$toString_impl_rsn63p(this.u2o_1);
  };
  protoOf(LineEndingMode).hashCode = function () {
    return LineEndingMode$hashCode_impl_lhaz2k(this.u2o_1);
  };
  protoOf(LineEndingMode).equals = function (other) {
    return LineEndingMode$equals_impl_h6m2s8(this.u2o_1, other);
  };
  function SourceByteReadChannel(source) {
    this.v2o_1 = source;
    this.w2o_1 = null;
  }
  protoOf(SourceByteReadChannel).m2d = function () {
    var tmp0_safe_receiver = this.w2o_1;
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'io.ktor.utils.io.CloseToken$Companion.wrapCause' call
      var tmp0_subject = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver);
      var tmp_0;
      if (tmp0_subject == null) {
        tmp_0 = null;
      } else {
        if (isInterface(tmp0_subject, CopyableThrowable)) {
          tmp_0 = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver).c1z();
        } else {
          if (tmp0_subject instanceof CancellationException) {
            tmp_0 = CancellationException$CancellationException_init_$Create$(CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver).message, CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver));
          } else {
            var p0 = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver);
            tmp_0 = new ClosedByteChannelException(p0);
          }
        }
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  protoOf(SourceByteReadChannel).b2f = function () {
    return this.v2o_1.g1o();
  };
  protoOf(SourceByteReadChannel).y2e = function () {
    var tmp0_safe_receiver = this.m2d();
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      throw tmp0_safe_receiver;
    }
    return this.v2o_1.f1o();
  };
  protoOf(SourceByteReadChannel).e2f = function (min, $completion) {
    var tmp0_safe_receiver = this.m2d();
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      throw tmp0_safe_receiver;
    }
    return this.v2o_1.i1o(fromInt(min));
  };
  protoOf(SourceByteReadChannel).h2f = function (cause) {
    if (!(this.w2o_1 == null))
      return Unit$instance;
    this.v2o_1.x3();
    var tmp1_elvis_lhs = cause == null ? null : cause.message;
    this.w2o_1 = new CloseToken(IOException$IOException_init_$Create$_0(tmp1_elvis_lhs == null ? 'Channel was cancelled' : tmp1_elvis_lhs, cause));
  };
  function decode(_this__u8e3s4, input, max) {
    max = max === VOID ? 2147483647 : max;
    var tmp0 = fromInt(max);
    // Inline function 'kotlin.comparisons.minOf' call
    var b = input.f1o().e1();
    var tmp$ret$0 = tmp0 <= b ? tmp0 : b;
    // Inline function 'kotlin.text.buildString' call
    var capacity = convertToInt(tmp$ret$0);
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$(capacity);
    decode_0(_this__u8e3s4, input, this_0, max);
    return this_0.toString();
  }
  function encode(_this__u8e3s4, input, fromIndex, toIndex) {
    fromIndex = fromIndex === VOID ? 0 : fromIndex;
    toIndex = toIndex === VOID ? charSequenceLength(input) : toIndex;
    // Inline function 'io.ktor.utils.io.core.buildPacket' call
    var builder = new Buffer();
    encodeToImpl(_this__u8e3s4, builder, input, fromIndex, toIndex);
    return builder;
  }
  function TooLongLineException(message) {
    MalformedInputException.call(this, message);
    captureStack(this, TooLongLineException);
  }
  function encodeToImpl(_this__u8e3s4, destination, input, fromIndex, toIndex) {
    var start = fromIndex;
    if (start >= toIndex)
      return Unit$instance;
    $l$loop: while (true) {
      var rc = encodeImpl(_this__u8e3s4, input, start, toIndex, destination);
      // Inline function 'kotlin.check' call
      if (!(rc >= 0)) {
        throw IllegalStateException$IllegalStateException_init_$Create$('Check failed.');
      }
      start = start + rc | 0;
      if (start >= toIndex)
        break $l$loop;
    }
  }
  function canRead(_this__u8e3s4) {
    return !_this__u8e3s4.g1o();
  }
  function readBytes(_this__u8e3s4, count) {
    count = count === VOID ? convertToInt(_this__u8e3s4.e1()) : count;
    return readByteArray(_this__u8e3s4, count);
  }
  function BytePacketBuilder() {
    return new Buffer();
  }
  function writeFully_0(_this__u8e3s4, buffer, offset, length) {
    offset = offset === VOID ? 0 : offset;
    length = length === VOID ? buffer.length - offset | 0 : length;
    _this__u8e3s4.p1p(buffer, offset, offset + length | 0);
  }
  function build(_this__u8e3s4) {
    return _this__u8e3s4.f1o();
  }
  function get_size(_this__u8e3s4) {
    return convertToInt(_this__u8e3s4.f1o().e1());
  }
  var ByteReadPacketEmpty;
  function ByteReadPacket(array, offset, length) {
    offset = offset === VOID ? 0 : offset;
    length = length === VOID ? array.length : length;
    _init_properties_ByteReadPacket_kt__28475y();
    // Inline function 'kotlin.apply' call
    var this_0 = new Buffer();
    this_0.p1p(array, offset, offset + length | 0);
    return this_0;
  }
  function get_remaining(_this__u8e3s4) {
    _init_properties_ByteReadPacket_kt__28475y();
    return _this__u8e3s4.f1o().e1();
  }
  function takeWhile(_this__u8e3s4, block) {
    _init_properties_ByteReadPacket_kt__28475y();
    while (!_this__u8e3s4.g1o() && block(_this__u8e3s4.f1o())) {
    }
  }
  function discard_0(_this__u8e3s4, count) {
    count = count === VOID ? 9223372036854775807n : count;
    _init_properties_ByteReadPacket_kt__28475y();
    _this__u8e3s4.i1o(count);
    // Inline function 'kotlin.comparisons.minOf' call
    var b = get_remaining(_this__u8e3s4);
    var countToDiscard = count <= b ? count : b;
    _this__u8e3s4.f1o().d1p(countToDiscard);
    return countToDiscard;
  }
  var properties_initialized_ByteReadPacket_kt_hw4st4;
  function _init_properties_ByteReadPacket_kt__28475y() {
    var state = properties_initialized_ByteReadPacket_kt_hw4st4;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_ByteReadPacket_kt_hw4st4 = 0;
    try {
      ByteReadPacketEmpty = new Buffer();
    } catch ($p) {
      var reason = $p;
      properties_initialized_ByteReadPacket_kt_hw4st4 = 2;
      staticInitializationFailure(reason);
    }
  }
  function readAvailable_0(_this__u8e3s4, buffer, offset, length) {
    offset = offset === VOID ? 0 : offset;
    length = length === VOID ? buffer.length - offset | 0 : length;
    var result = _this__u8e3s4.e1p(buffer, offset, offset + length | 0);
    return result === -1 ? 0 : result;
  }
  function toByteArray_0(_this__u8e3s4, charset) {
    charset = charset === VOID ? Charsets$getInstance().x2o_1 : charset;
    if (charset.equals(Charsets$getInstance().x2o_1))
      return encodeToByteArray(_this__u8e3s4);
    return encodeToByteArray_0(charset.a2p(), _this__u8e3s4, 0, _this__u8e3s4.length);
  }
  function writeText(_this__u8e3s4, text, fromIndex, toIndex, charset) {
    fromIndex = fromIndex === VOID ? 0 : fromIndex;
    toIndex = toIndex === VOID ? charSequenceLength(text) : toIndex;
    charset = charset === VOID ? Charsets$getInstance().x2o_1 : charset;
    if (charset === Charsets$getInstance().x2o_1) {
      return writeString(_this__u8e3s4, toString_1(text), fromIndex, toIndex);
    }
    encodeToImpl(charset.a2p(), _this__u8e3s4, text, fromIndex, toIndex);
  }
  function get_ByteArrayPool() {
    _init_properties_ByteArrayPool_kt__kfi3uj();
    return ByteArrayPool;
  }
  var ByteArrayPool;
  function ByteArrayPool$1() {
    DefaultPool.call(this, 128);
  }
  protoOf(ByteArrayPool$1).e2p = function () {
    return new Int8Array(4096);
  };
  var properties_initialized_ByteArrayPool_kt_td6pfh;
  function _init_properties_ByteArrayPool_kt__kfi3uj() {
    var state = properties_initialized_ByteArrayPool_kt_td6pfh;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_ByteArrayPool_kt_td6pfh = 0;
    try {
      ByteArrayPool = new ByteArrayPool$1();
    } catch ($p) {
      var reason = $p;
      properties_initialized_ByteArrayPool_kt_td6pfh = 2;
      staticInitializationFailure(reason);
    }
  }
  function ObjectPool() {
  }
  function NoPoolImpl() {
  }
  protoOf(NoPoolImpl).m2p = function (instance) {
    return Unit$instance;
  };
  protoOf(NoPoolImpl).n1v = function () {
    return Unit$instance;
  };
  function MalformedInputException(message) {
    IOException$IOException_init_$Init$_0(message, this);
    captureStack(this, MalformedInputException);
  }
  var Charset$Companion$instance;
  function Charset$Companion() {
  }
  protoOf(Charset$Companion).n2p = function (name) {
    switch (name) {
      case 'UTF-8':
      case 'utf-8':
      case 'UTF8':
      case 'utf8':
        return Charsets$getInstance().x2o_1;
    }
    var tmp;
    switch (name) {
      case 'ISO-8859-1':
      case 'iso-8859-1':
        var tmp_0 = true;
        break;
      default:
        // Inline function 'kotlin.let' call

        var it = replace_0(name, Char$__init__impl__fq95zl(95), Char$__init__impl__fq95zl(45));
        var tmp_1;
        if (it === 'iso-8859-1') {
          tmp_1 = true;
        } else {
          // Inline function 'kotlin.text.lowercase' call
          // Inline function 'kotlin.js.asDynamic' call
          tmp_1 = it.toLowerCase() === 'iso-8859-1';
        }

        tmp_0 = tmp_1;
        break;
    }
    if (tmp_0) {
      tmp = true;
    } else {
      tmp = name === 'latin1' || name === 'Latin1';
    }
    if (tmp) {
      return Charsets$getInstance().y2o_1;
    }
    throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Charset ' + name + ' is not supported');
  };
  function Charset(_name) {
    this.z2o_1 = _name;
  }
  protoOf(Charset).equals = function (other) {
    if (this === other)
      return true;
    if (other == null || !(this.constructor == other.constructor))
      return false;
    if (!(other instanceof Charset))
      THROW_CCE();
    return this.z2o_1 === other.z2o_1;
  };
  protoOf(Charset).hashCode = function () {
    return getStringHashCode(this.z2o_1);
  };
  protoOf(Charset).toString = function () {
    return this.z2o_1;
  };
  function get_name(_this__u8e3s4) {
    return _this__u8e3s4.z2o_1;
  }
  var Charsets$instance;
  function Charsets$getInstance() {
    if (Charsets$instance == null)
      new Charsets();
    return Charsets$instance;
  }
  function Charsets() {
    Charsets$instance = this;
    this.x2o_1 = new CharsetImpl('UTF-8');
    this.y2o_1 = new CharsetImpl('ISO-8859-1');
  }
  function CharsetDecoder(_charset) {
    this.p2p_1 = _charset;
  }
  function CharsetEncoder(_charset) {
    this.q2p_1 = _charset;
  }
  function forName(_this__u8e3s4, name) {
    return Charset$Companion$instance.n2p(name);
  }
  function decode_0(_this__u8e3s4, input, dst, max) {
    var decoder = Decoder(get_name(get_charset(_this__u8e3s4)), true);
    input.i1o(fromInt(max));
    var tmp0 = input.f1o().e1();
    // Inline function 'kotlin.comparisons.minOf' call
    var b = fromInt(max);
    var count = tmp0 <= b ? tmp0 : b;
    var array = readByteArray(input, convertToInt(count));
    var tmp;
    try {
      // Inline function 'org.khronos.webgl.toInt8Array' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = decoder.r2p(array);
    } catch ($p) {
      if ($p instanceof Error) {
        var cause = $p;
        var tmp0_elvis_lhs = cause.message;
        throw new MalformedInputException('Failed to decode bytes: ' + (tmp0_elvis_lhs == null ? 'no cause provided' : tmp0_elvis_lhs));
      } else {
        throw $p;
      }
    }
    var result = tmp;
    dst.b1(result);
    return result.length;
  }
  function encodeImpl(_this__u8e3s4, input, fromIndex, toIndex, dst) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(fromIndex <= toIndex)) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString_1(message));
    }
    if (get_charset_0(_this__u8e3s4).equals(Charsets$getInstance().y2o_1)) {
      return encodeISO88591(input, fromIndex, toIndex, dst);
    }
    // Inline function 'kotlin.require' call
    if (!(get_charset_0(_this__u8e3s4) === Charsets$getInstance().x2o_1)) {
      var message_0 = 'Only UTF-8 encoding is supported in JS';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString_1(message_0));
    }
    var encoder = new TextEncoder();
    // Inline function 'kotlin.text.substring' call
    var tmp$ret$5 = toString_1(charSequenceSubSequence(input, fromIndex, toIndex));
    var result = encoder.encode(tmp$ret$5);
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    dst.s1p(result);
    return result.length;
  }
  function encodeToByteArray_0(_this__u8e3s4, input, fromIndex, toIndex) {
    fromIndex = fromIndex === VOID ? 0 : fromIndex;
    toIndex = toIndex === VOID ? charSequenceLength(input) : toIndex;
    return encodeToByteArrayImpl(_this__u8e3s4, input, fromIndex, toIndex);
  }
  function CharsetImpl(name) {
    Charset.call(this, name);
  }
  protoOf(CharsetImpl).a2p = function () {
    return new CharsetEncoderImpl(this);
  };
  protoOf(CharsetImpl).o2p = function () {
    return new CharsetDecoderImpl(this);
  };
  function get_charset(_this__u8e3s4) {
    return _this__u8e3s4.p2p_1;
  }
  function get_charset_0(_this__u8e3s4) {
    return _this__u8e3s4.q2p_1;
  }
  function encodeToByteArrayImpl(_this__u8e3s4, input, fromIndex, toIndex) {
    fromIndex = fromIndex === VOID ? 0 : fromIndex;
    toIndex = toIndex === VOID ? charSequenceLength(input) : toIndex;
    var start = fromIndex;
    if (start >= toIndex)
      return new Int8Array(0);
    var dst = new Buffer();
    var rc = encodeImpl(_this__u8e3s4, input, start, toIndex, dst);
    start = start + rc | 0;
    if (start === toIndex) {
      return readByteArray_0(dst);
    }
    encodeToImpl(_this__u8e3s4, dst, input, start, toIndex);
    return readByteArray_0(dst);
  }
  function CharsetEncoderImpl(charset) {
    CharsetEncoder.call(this, charset);
    this.u2p_1 = charset;
  }
  protoOf(CharsetEncoderImpl).toString = function () {
    return 'CharsetEncoderImpl(' + 'charset=' + this.u2p_1.toString() + ')';
  };
  protoOf(CharsetEncoderImpl).hashCode = function () {
    return this.u2p_1.hashCode();
  };
  protoOf(CharsetEncoderImpl).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof CharsetEncoderImpl))
      return false;
    if (!this.u2p_1.equals(other.u2p_1))
      return false;
    return true;
  };
  function CharsetDecoderImpl(charset) {
    CharsetDecoder.call(this, charset);
    this.w2p_1 = charset;
  }
  protoOf(CharsetDecoderImpl).toString = function () {
    return 'CharsetDecoderImpl(' + 'charset=' + this.w2p_1.toString() + ')';
  };
  protoOf(CharsetDecoderImpl).hashCode = function () {
    return this.w2p_1.hashCode();
  };
  protoOf(CharsetDecoderImpl).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof CharsetDecoderImpl))
      return false;
    if (!this.w2p_1.equals(other.w2p_1))
      return false;
    return true;
  };
  function Decoder(encoding, fatal) {
    fatal = fatal === VOID ? true : fatal;
    var tmp;
    try {
      tmp = toKtor(new TextDecoder(encoding, textDecoderOptions(fatal)));
    } catch ($p) {
      var tmp_0;
      if ($p instanceof Error) {
        var cause = $p;
        tmp_0 = new TextDecoderFallback(encoding, fatal);
      } else {
        throw $p;
      }
      tmp = tmp_0;
    }
    return tmp;
  }
  function toKtor(_this__u8e3s4) {
    return new toKtor$1(_this__u8e3s4);
  }
  function textDecoderOptions(fatal) {
    fatal = fatal === VOID ? false : fatal;
    // Inline function 'kotlin.apply' call
    var this_0 = new Object();
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.with' call
    this_0.fatal = fatal;
    return this_0;
  }
  function toKtor$1($this_toKtor) {
    this.x2p_1 = $this_toKtor;
  }
  protoOf(toKtor$1).r2p = function (buffer) {
    return this.x2p_1.decode(buffer);
  };
  function get_ENCODING_ALIASES() {
    _init_properties_TextDecoderFallback_js_kt__an7r6m();
    return ENCODING_ALIASES;
  }
  var ENCODING_ALIASES;
  function get_REPLACEMENT() {
    _init_properties_TextDecoderFallback_js_kt__an7r6m();
    return REPLACEMENT;
  }
  var REPLACEMENT;
  function TextDecoderFallback(encoding, fatal) {
    this.y2p_1 = fatal;
    // Inline function 'kotlin.text.trim' call
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var requestedEncoding = toString_1(trim(isCharSequence(encoding) ? encoding : THROW_CCE())).toLowerCase();
    // Inline function 'kotlin.check' call
    if (!get_ENCODING_ALIASES().i2(requestedEncoding)) {
      var message = encoding + ' is not supported.';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString_1(message));
    }
  }
  protoOf(TextDecoderFallback).r2p = function (buffer) {
    // Inline function 'io.ktor.utils.io.core.buildPacket' call
    var builder = new Buffer();
    var bytes = buffer instanceof Int8Array ? buffer : THROW_CCE();
    var inductionVariable = 0;
    var last = bytes.length;
    if (inductionVariable < last)
      $l$loop: do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'org.khronos.webgl.get' call
        // Inline function 'kotlin.js.asDynamic' call
        var byte = bytes[index];
        var point = toCodePoint(byte);
        if (point < 0) {
          // Inline function 'kotlin.check' call
          if (!!this.y2p_1) {
            var message = 'Invalid character: ' + point;
            throw IllegalStateException$IllegalStateException_init_$Create$(toString_1(message));
          }
          writeFully_0(builder, get_REPLACEMENT());
          continue $l$loop;
        }
        if (point > 255) {
          builder.z1p(toByte(point >> 8));
        }
        builder.z1p(toByte(point & 255));
      }
       while (inductionVariable < last);
    return decodeToString_0(readByteArray_0(builder));
  };
  function toCodePoint(_this__u8e3s4) {
    _init_properties_TextDecoderFallback_js_kt__an7r6m();
    var value = _this__u8e3s4 & 255;
    if (isASCII(value)) {
      return value;
    }
    return get_WIN1252_TABLE()[value - 128 | 0];
  }
  function isASCII(_this__u8e3s4) {
    _init_properties_TextDecoderFallback_js_kt__an7r6m();
    return 0 <= _this__u8e3s4 ? _this__u8e3s4 <= 127 : false;
  }
  var properties_initialized_TextDecoderFallback_js_kt_6rekzk;
  function _init_properties_TextDecoderFallback_js_kt__an7r6m() {
    var state = properties_initialized_TextDecoderFallback_js_kt_6rekzk;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_TextDecoderFallback_js_kt_6rekzk = 0;
    try {
      ENCODING_ALIASES = setOf(['ansi_x3.4-1968', 'ascii', 'cp1252', 'cp819', 'csisolatin1', 'ibm819', 'iso-8859-1', 'iso-ir-100', 'iso8859-1', 'iso88591', 'iso_8859-1', 'iso_8859-1:1987', 'l1', 'latin1', 'us-ascii', 'windows-1252', 'x-cp1252']);
      // Inline function 'kotlin.byteArrayOf' call
      REPLACEMENT = new Int8Array([-17, -65, -67]);
    } catch ($p) {
      var reason = $p;
      properties_initialized_TextDecoderFallback_js_kt_6rekzk = 2;
      staticInitializationFailure(reason);
    }
  }
  function readText_0(_this__u8e3s4, charset, max) {
    charset = charset === VOID ? Charsets$getInstance().x2o_1 : charset;
    max = max === VOID ? 2147483647 : max;
    if (charset.equals(Charsets$getInstance().x2o_1)) {
      if (max === 2147483647)
        return readString_1(_this__u8e3s4);
      _this__u8e3s4.i1o(fromInt(max));
      var tmp0 = _this__u8e3s4.f1o().e1();
      // Inline function 'kotlin.math.min' call
      var b = fromInt(max);
      var count = tmp0 <= b ? tmp0 : b;
      return readString(_this__u8e3s4, count);
    }
    return decode(charset.o2p(), _this__u8e3s4, max);
  }
  function get_DEVELOPMENT_MODE() {
    return false;
  }
  function ioDispatcher() {
    return Dispatchers$getInstance().q22_1;
  }
  function encodeISO88591(input, fromIndex, toIndex, dst) {
    if (fromIndex >= toIndex)
      return 0;
    var inductionVariable = fromIndex;
    if (inductionVariable < toIndex)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.code' call
        var this_0 = charSequenceGet(input, index);
        var character = Char$toInt_impl_972ymf(this_0);
        if (character > 255) {
          failedToMapError(character);
        }
        dst.z1p(toByte(character));
      }
       while (inductionVariable < toIndex);
    return toIndex - fromIndex | 0;
  }
  function failedToMapError(ch) {
    throw new MalformedInputException('The character with unicode point ' + ch + " couldn't be mapped to ISO-8859-1 character");
  }
  function get_WIN1252_TABLE() {
    _init_properties_Win1252Table_kt__tl0v64();
    return WIN1252_TABLE;
  }
  var WIN1252_TABLE;
  var properties_initialized_Win1252Table_kt_pkmjoq;
  function _init_properties_Win1252Table_kt__tl0v64() {
    var state = properties_initialized_Win1252Table_kt_pkmjoq;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_Win1252Table_kt_pkmjoq = 0;
    try {
      // Inline function 'kotlin.intArrayOf' call
      WIN1252_TABLE = new Int32Array([8364, -1, 8218, 402, 8222, 8230, 8224, 8225, 710, 8240, 352, 8249, 338, -1, 381, -1, -1, 8216, 8217, 8220, 8221, 8226, 8211, 8212, 732, 8482, 353, 8250, 339, -1, 382, 376, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169, 170, 171, 172, 173, 174, 175, 176, 177, 178, 179, 180, 181, 182, 183, 184, 185, 186, 187, 188, 189, 190, 191, 192, 193, 194, 195, 196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 210, 211, 212, 213, 214, 215, 216, 217, 218, 219, 220, 221, 222, 223, 224, 225, 226, 227, 228, 229, 230, 231, 232, 233, 234, 235, 236, 237, 238, 239, 240, 241, 242, 243, 244, 245, 246, 247, 248, 249, 250, 251, 252, 253, 254, 255]);
    } catch ($p) {
      var reason = $p;
      properties_initialized_Win1252Table_kt_pkmjoq = 2;
      staticInitializationFailure(reason);
    }
  }
  var properties_initialized_Synchronized_kt_8bwsba;
  function DefaultPool(capacity) {
    this.f2p_1 = capacity;
    // Inline function 'kotlin.arrayOfNulls' call
    var size = this.f2p_1;
    this.g2p_1 = Array(size);
    this.h2p_1 = 0;
  }
  protoOf(DefaultPool).i2p = function (instance) {
  };
  protoOf(DefaultPool).j2p = function (instance) {
    return instance;
  };
  protoOf(DefaultPool).k2p = function (instance) {
  };
  protoOf(DefaultPool).l2p = function () {
    if (this.h2p_1 === 0)
      return this.e2p();
    this.h2p_1 = this.h2p_1 - 1 | 0;
    var idx = this.h2p_1;
    var instance = ensureNotNull(this.g2p_1[idx]);
    this.g2p_1[idx] = null;
    return this.j2p(instance);
  };
  protoOf(DefaultPool).m2p = function (instance) {
    this.k2p(instance);
    if (this.h2p_1 === this.f2p_1) {
      this.i2p(instance);
    } else {
      var _unary__edvuaz = this.h2p_1;
      this.h2p_1 = _unary__edvuaz + 1 | 0;
      this.g2p_1[_unary__edvuaz] = instance;
    }
  };
  protoOf(DefaultPool).n1v = function () {
    var inductionVariable = 0;
    var last = this.h2p_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var instance = ensureNotNull(this.g2p_1[i]);
        this.g2p_1[i] = null;
        this.i2p(instance);
      }
       while (inductionVariable < last);
    this.h2p_1 = 0;
  };
  //region block: post-declaration
  protoOf(ByteChannel$Slot$Read).x2c = resume;
  protoOf(ByteChannel$Slot$Read).y2c = resume_0;
  protoOf(ByteChannel$Slot$Write).x2c = resume;
  protoOf(ByteChannel$Slot$Write).y2c = resume_0;
  protoOf(ByteChannel).f2f = awaitContent$default;
  protoOf(ByteReadChannel$Companion$Empty$1).f2f = awaitContent$default;
  protoOf(CountedByteReadChannel).f2f = awaitContent$default;
  protoOf(SourceByteReadChannel).f2f = awaitContent$default;
  protoOf(DefaultPool).x3 = close;
  protoOf(NoPoolImpl).x3 = close;
  //endregion
  //region block: init
  ByteChannel$Slot$Empty$instance = new ByteChannel$Slot$Empty();
  ByteChannel$Slot$static_init_state = 1;
  ByteReadChannel$static_init_state = 1;
  properties_initialized_ByteWriteChannelOperations_kt_acrf6u = 1;
  CloseToken$Companion$instance = new CloseToken$Companion();
  properties_initialized_CloseToken_kt_lgg8zn = 1;
  LineEnding$static_init_state = 1;
  LineEndingMode$static_init_state = 1;
  properties_initialized_ByteReadPacket_kt_hw4st4 = 1;
  properties_initialized_ByteArrayPool_kt_td6pfh = 1;
  Charset$Companion$instance = new Charset$Companion();
  properties_initialized_TextDecoderFallback_js_kt_6rekzk = 1;
  properties_initialized_Win1252Table_kt_pkmjoq = 1;
  properties_initialized_Synchronized_kt_8bwsba = 1;
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = LineEndingMode$plus_impl_99mmfn;
  _.$_$.b = Charsets$getInstance;
  _.$_$.c = ByteReadChannel$Companion$getInstance;
  _.$_$.d = LineEndingMode$Companion$getInstance;
  _.$_$.e = copyTo;
  _.$_$.f = copyTo_0;
  _.$_$.g = readAvailable;
  _.$_$.h = readBuffer;
  _.$_$.i = readLineStrictTo;
  _.$_$.j = readPacket;
  _.$_$.k = readUntil;
  _.$_$.l = skipIfFound;
  _.$_$.m = toByteArray;
  _.$_$.n = writeFully;
  _.$_$.o = writePacket;
  _.$_$.p = MalformedInputException;
  _.$_$.q = decode;
  _.$_$.r = encode;
  _.$_$.s = forName;
  _.$_$.t = get_name;
  _.$_$.u = BytePacketBuilder;
  _.$_$.v = ByteReadPacket;
  _.$_$.w = build;
  _.$_$.x = canRead;
  _.$_$.y = readText_0;
  _.$_$.z = get_remaining;
  _.$_$.a1 = get_size;
  _.$_$.b1 = takeWhile;
  _.$_$.c1 = toByteArray_0;
  _.$_$.d1 = writeFully_0;
  _.$_$.e1 = writeText;
  _.$_$.f1 = get_ByteArrayPool;
  _.$_$.g1 = DefaultPool;
  _.$_$.h1 = NoPoolImpl;
  _.$_$.i1 = ByteChannel;
  _.$_$.j1 = ByteReadChannel;
  _.$_$.k1 = ByteReadChannel_1;
  _.$_$.l1 = ClosedByteChannelException;
  _.$_$.m1 = WriterScope;
  _.$_$.n1 = attachJob;
  _.$_$.o1 = attachWriterJob;
  _.$_$.p1 = cancel_0;
  _.$_$.q1 = close_0;
  _.$_$.r1 = counted;
  _.$_$.s1 = invokeOnCompletion;
  _.$_$.t1 = ioDispatcher;
  _.$_$.u1 = readText;
  _.$_$.v1 = rethrowCloseCauseIfNeeded;
  _.$_$.w1 = writer_0;
  _.$_$.x1 = writer;
  //endregion
  return _;
}));

//# sourceMappingURL=ktor-ktor-io.js.map
